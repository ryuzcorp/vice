import {
  copyFile,
  mkdir,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import path from "node:path";

import { transformAsync } from "@babel/core";
import stylexBabelPlugin from "@stylexjs/babel-plugin";

const ROOT = path.join(import.meta.dirname, "..");
const SRC_DIR = path.join(ROOT, "src");
const DIST_DIR = path.join(ROOT, "dist");

type StylexRule = Parameters<
  typeof stylexBabelPlugin.processStylexRules
>[0][number];

interface StylexMetadata {
  stylex?: StylexRule[];
}

const isSourceFile = (name: string): boolean =>
  name.endsWith(".ts") && !name.endsWith(".test.ts") && !name.endsWith(".d.ts");

const collectFiles = async (dir: string): Promise<string[]> => {
  const entries = await readdir(dir, { withFileTypes: true });
  const sorted = entries.toSorted((a, b) => a.name.localeCompare(b.name));

  const nested = await Promise.all(
    sorted.map((entry) => {
      const full = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        return collectFiles(full);
      }

      return entry.isFile() && isSourceFile(entry.name) ? [full] : [];
    })
  );

  return nested.flat();
};

const transformFile = async (
  srcPath: string,
  outPath: string
): Promise<StylexRule[]> => {
  const source = await readFile(srcPath, "utf-8");

  const transformed = await transformAsync(source, {
    babelrc: false,
    configFile: false,
    // Hash against the emitted `dist/*.js` path so downstream StyleX consumers
    // importing `coatx/tokens.stylex` produce identical CSS variable hashes.
    filename: outPath,
    plugins: [
      [
        stylexBabelPlugin,
        {
          dev: false,
          runtimeInjection: false,
          treeshakeCompensation: true,
          unstable_moduleResolution: {
            rootDir: ROOT,
            type: "commonJS",
          },
        },
      ],
    ],
    presets: [
      [
        "@babel/preset-typescript",
        {
          allExtensions: true,
          onlyRemoveTypeImports: true,
        },
      ],
    ],
  });

  if (!transformed?.code) {
    throw new Error(`StyleX transform produced no output for ${srcPath}`);
  }

  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, `${transformed.code}\n`);

  // SAFETY: @stylexjs/babel-plugin attaches collected rules at metadata.stylex.
  const meta = transformed.metadata as StylexMetadata | undefined;

  return Array.isArray(meta?.stylex) ? meta.stylex : [];
};

const outPathFor = (srcPath: string): string =>
  path.join(DIST_DIR, path.relative(SRC_DIR, srcPath).replace(/\.ts$/u, ".js"));

const transformGroup = async (files: string[]): Promise<StylexRule[]> => {
  const groups = await Promise.all(
    files.map((file) => transformFile(file, outPathFor(file)))
  );

  return groups.flat();
};

const build = async (): Promise<void> => {
  await rm(DIST_DIR, { force: true, recursive: true });
  await mkdir(DIST_DIR, { recursive: true });

  const allFiles = await collectFiles(SRC_DIR);
  const tokenFiles = allFiles.filter((f) => f.endsWith("tokens.stylex.ts"));

  const themeFiles = allFiles.filter(
    (f) => f.endsWith(".stylex.ts") && !f.endsWith("tokens.stylex.ts")
  );

  const recipeFiles = allFiles.filter((f) => !f.endsWith(".stylex.ts"));

  // Pass 1: emit token var definitions into dist/ so themes and recipes resolve them.
  const tokenRules = await transformGroup(tokenFiles);

  // Pass 2: emit themes referencing dist/tokens.stylex.js.
  const themeRules = await transformGroup(themeFiles);

  // Pass 3: emit component recipes referencing dist/tokens.stylex.js.
  const recipeRules = await transformGroup(recipeFiles);

  // Plain StyleX `useLayers: true` output: every rule lives in top-level
  // `@layer priority1..7`, the same layer names a consumer's own StyleX build
  // emits. Sharing them keeps atomic precedence correct when both sheets carry
  // the same atom (a consumer's `border-width` shorthand must not outrank a coatx
  // `border-bottom-width` longhand). Non-StyleX apps that want one named layer
  // import it as `@import "coatx/styles.css" layer(coatx);`.
  const css = stylexBabelPlugin.processStylexRules(
    [...tokenRules, ...themeRules, ...recipeRules],
    { useLayers: true }
  );

  await writeFile(path.join(DIST_DIR, "styles.css"), `${css}\n`);

  // The oxlint plugin is plain ESM with no compile step and no runtime
  // dependencies: copy it and its types verbatim into the tarball.
  await Promise.all(
    ["oxlint.js", "oxlint.d.ts"].map((file) =>
      copyFile(path.join(SRC_DIR, file), path.join(DIST_DIR, file))
    )
  );

  const tsc = Bun.spawnSync(["bun", "x", "tsc", "-p", "tsconfig.build.json"], {
    cwd: ROOT,
    stderr: "inherit",
    stdout: "inherit",
  });

  if (tsc.exitCode !== 0) {
    throw new Error(`Declaration emit failed with exit code ${tsc.exitCode}`);
  }
};

await build();
