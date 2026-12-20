import { cp, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { transformAsync } from "@babel/core";
import stylexBabelPlugin from "@stylexjs/babel-plugin";

const ROOT = path.join(import.meta.dirname, "..");
const CONSUMERS_SRC = path.join(ROOT, "tests", "consumers");

interface StepResult {
  name: string;
  ok: boolean;
  detail: string;
}

const results: StepResult[] = [];

const record = (name: string, ok: boolean, detail: string): void => {
  results.push({ name, ok, detail });

  console.log(`${ok ? "PASS" : "FAIL"} ${name} — ${detail}`);
};

const run = (cmd: string[], cwd: string) => {
  const proc = Bun.spawnSync(cmd, { cwd, stdout: "pipe", stderr: "pipe" });

  return {
    exitCode: proc.exitCode ?? 1,
    stdout: proc.stdout.toString().trim(),
    stderr: proc.stderr.toString().trim(),
  };
};

const mustRun = (name: string, cmd: string[], cwd: string): string => {
  const out = run(cmd, cwd);
  const ok = out.exitCode === 0;

  record(
    name,
    ok,
    ok ? "exit 0" : `exit ${out.exitCode}: ${out.stderr.slice(-500)}`
  );

  if (!ok) {
    throw new Error(`step failed: ${name}`);
  }

  return out.stdout;
};

// --- Minimal cascade engine: exact for single-class selectors -----------------
interface CascadeRule {
  layerPath: string[];
  selector: string;
  declarations: Map<string, string>;
  sheet: number;
  order: number;
}

interface ParsedSheet {
  rules: CascadeRule[];
  layerIndex: Map<string, number>;
}

const parseDeclarations = (body: string): Map<string, string> => {
  const map = new Map<string, string>();

  for (const part of body.split(";")) {
    const idx = part.indexOf(":");

    if (idx === -1) {
      continue;
    }

    const prop = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();

    if (prop && val) {
      map.set(prop, val);
    }
  }

  return map;
};

interface BalancedSlice {
  body: string;
  next: number;
}

const readBalanced = (css: string, from: number): BalancedSlice => {
  let depth = 1;
  let i = from;

  while (i < css.length && depth > 0) {
    if (css[i] === "{") {
      depth += 1;
    } else if (css[i] === "}") {
      depth -= 1;
    }

    i += 1;
  }

  return { body: css.slice(from, i - 1), next: i };
};

const parseLayerHeader = (
  rest: string
): { names: string[]; isStatement: boolean; length: number } | null => {
  const head = /^@layer\s+(?<names>[^;{]+)(?<term>[;{])/u.exec(rest);

  if (!head?.groups) {
    return null;
  }

  const names = (head.groups.names ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    names,
    isStatement: (head.groups.term ?? "") === ";",
    length: head[0].length,
  };
};

const parseCascade = (sheets: string[]): ParsedSheet => {
  const rules: CascadeRule[] = [];
  const layerIndex = new Map<string, number>();
  let counter = 0;

  const registerLayer = (layerPath: string[], name: string): void => {
    const key = [...layerPath, name].join("");

    if (!layerIndex.has(key)) {
      layerIndex.set(key, layerIndex.size);
    }
  };

  const parseBlock = (
    css: string,
    layerPath: string[],
    sheet: number
  ): void => {
    let i = 0;

    while (i < css.length) {
      while (i < css.length && /\s/u.test(css[i] ?? "")) {
        i += 1;
      }

      if (i >= css.length) {
        break;
      }

      if (css.startsWith("@layer", i)) {
        const header = parseLayerHeader(css.slice(i));

        if (!header) {
          break;
        }

        i += header.length;

        if (header.isStatement) {
          for (const n of header.names) {
            registerLayer(layerPath, n);
          }
        } else {
          for (const n of header.names) {
            registerLayer(layerPath, n);

            const block = readBalanced(css, i);
            i = block.next;

            parseBlock(block.body, [...layerPath, n], sheet);
          }
        }

        continue;
      }

      if (css[i] === "@") {
        const open = css.indexOf("{", i);
        const semi = css.indexOf(";", i);

        if (open !== -1 && (semi === -1 || open < semi)) {
          const atName = css.slice(i, open).trim();
          i = open + 1;
          const body = readBalanced(css, i);
          i = body.next;

          if (atName.startsWith("@keyframes")) {
            continue;
          }

          parseBlock(body.body, layerPath, sheet);
        } else if (semi === -1) {
          break;
        } else {
          i = semi + 1;
        }

        continue;
      }

      const open = css.indexOf("{", i);

      if (open === -1) {
        break;
      }

      const selector = css.slice(i, open).trim();
      i = open + 1;
      const body = readBalanced(css, i);
      i = body.next;

      for (const sel of selector.split(",")) {
        rules.push({
          layerPath,
          selector: sel.trim(),
          declarations: parseDeclarations(body.body),
          sheet,
          order: counter,
        });

        counter += 1;
      }
    }
  };

  for (const [sheet, css] of sheets.entries()) {
    parseBlock(css.replaceAll(/\/\*[\s\S]*?\*\//gu, ""), [], sheet);
  }

  return { rules, layerIndex };
};

const layerKeyOf = (
  layerPath: string[],
  layerIndex: Map<string, number>
): number[] =>
  layerPath.map(
    (_, i) => layerIndex.get(layerPath.slice(0, i + 1).join("")) ?? -1
  );

const compareKeys = (a: number[], b: number[]): number => {
  const n = Math.min(a.length, b.length);

  for (let k = 0; k < n; k += 1) {
    if ((a[k] ?? 0) !== (b[k] ?? 0)) {
      return (a[k] ?? 0) - (b[k] ?? 0);
    }
  }

  return a.length - b.length;
};

const SELECTOR_PATTERN =
  /^(?<all>\.[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*)(?<hover>:hover)?$/u;

const cascadeWinner = (
  sheets: string[],
  classes: string[],
  property: string,
  state: "default" | "hover" = "default"
): { value: string; sheet: number } | null => {
  const { rules, layerIndex } = parseCascade(sheets);
  const set = new Set(classes);

  const matching = rules.filter((r) => {
    if (!r.declarations.has(property)) {
      return false;
    }

    const m = SELECTOR_PATTERN.exec(r.selector);

    if (!m?.groups) {
      return false;
    }

    const cls = (m.groups.all ?? "").split(".").filter(Boolean);

    if (!cls.every((c) => set.has(c))) {
      return false;
    }

    const wantsHover = (m.groups.hover ?? "") === ":hover";

    return state === "hover" ? wantsHover || !m.groups.hover : !wantsHover;
  });

  if (matching.length === 0) {
    return null;
  }

  matching.sort((a, b) => {
    const keyA = layerKeyOf(a.layerPath, layerIndex);
    const keyB = layerKeyOf(b.layerPath, layerIndex);

    const byLayer = compareKeys(
      keyA.length === 0 ? [Number.MAX_SAFE_INTEGER] : keyA,
      keyB.length === 0 ? [Number.MAX_SAFE_INTEGER] : keyB
    );

    if (byLayer !== 0) {
      return byLayer;
    }

    const specA =
      a.selector.split(".").length + (a.selector.includes(":") ? 1 : 0);

    const specB =
      b.selector.split(".").length + (b.selector.includes(":") ? 1 : 0);

    if (specA !== specB) {
      return specA - specB;
    }

    if (a.sheet !== b.sheet) {
      return a.sheet - b.sheet;
    }

    return a.order - b.order;
  });

  const winner = matching.at(-1);

  if (!winner) {
    return null;
  }

  return {
    value: winner.declarations.get(property) ?? "",
    sheet: winner.sheet,
  };
};

// --- Matrix ------------------------------------------------------------------
const TSC_BASE = [
  "bun",
  "x",
  "tsc",
  "--noEmit",
  "--strict",
  "--skipLibCheck",
  "--target",
  "es2022",
  "--module",
  "esnext",
  "--moduleResolution",
  "bundler",
];

const MATRIX_INSTALLS = [
  "react",
  "react-dom",
  "@types/react@^19",
  "@types/react-dom@^19",
  "preact",
  "preact-render-to-string",
  "solid-js@^1",
  "vue",
  "@vue/server-renderer",
  "svelte",
  "svelte-check",
  "astro",
  "@astrojs/check",
  "typescript@^6",
  "@types/node",
  "@happy-dom/global-registrator",
  "ilha@^0.17.1",
  "@stylexjs/stylex",
  "@stylexjs/babel-plugin",
  "@babel/core",
  "@babel/preset-typescript",
];

const prepareWorkspace = async (): Promise<{
  dir: string;
  consumers: string;
}> => {
  mustRun("build", ["bun", "scripts/build.ts"], ROOT);

  const packOut = mustRun("pack", ["bun", "pm", "pack"], ROOT);

  const tarballName =
    packOut
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line.endsWith(".tgz") && !line.includes(" ")) ?? "";

  const tarball = path.join(ROOT, tarballName);

  if (!tarballName.endsWith(".tgz") || !(await Bun.file(tarball).exists())) {
    record("pack", false, `unexpected pack output: ${packOut.slice(-200)}`);

    throw new Error("pack produced no tarball");
  }

  record("pack-name", true, tarballName);

  const dir = await mkdtemp(path.join(tmpdir(), "coatx-consumers-"));
  mustRun("temp-install", ["bun", "add", tarball, ...MATRIX_INSTALLS], dir);

  const consumers = path.join(dir, "consumers");
  await cp(CONSUMERS_SRC, consumers, { recursive: true });

  return { dir, consumers };
};

const readTarballContext = async (
  dir: string
): Promise<{ expectedTokens: string[]; distCss: string }> => {
  const expectedOut = run(
    [
      "bun",
      "-e",
      'import { button } from "coatx/button"; console.log(button({ variant: "outline" }));',
    ],
    dir
  );

  if (expectedOut.exitCode !== 0) {
    record("tarball-import", false, expectedOut.stderr.slice(-500));

    throw new Error("cannot import installed tarball");
  }

  record("tarball-import", true, "coatx/button resolves from tarball");

  const expectedTokens = expectedOut.stdout.split(" ").filter(Boolean);

  const distCss = await readFile(
    path.join(dir, "node_modules", "coatx", "dist", "styles.css"),
    "utf-8"
  );

  return { expectedTokens, distCss };
};

const verifyStylexConsumer = async (
  dir: string,
  distCss: string
): Promise<{ consumerCss: string; probeClasses: string[] }> => {
  const probeSource = [
    'import * as stylex from "@stylexjs/stylex";',
    'import { colors } from "coatx/tokens.stylex";',
    'import { buttonStyles } from "coatx/button";',
    'import { cx } from "coatx";',
    "",
    "export const brandTheme = stylex.createTheme(colors, {",
    '  primary: "oklch(0.62 0.21 255)",',
    '  ring: "oklch(0.62 0.21 255)",',
    "});",
    "",
    "const custom = stylex.create({",
    "  square: {",
    "    borderRadius: 0,",
    "  },",
    "});",
    "",
    "export const squareButton = (): string =>",
    "  cx([buttonStyles.base, buttonStyles.variantDefault, custom.square]);",
    "",
  ].join("\n");

  const transformed = await transformAsync(probeSource, {
    babelrc: false,
    configFile: false,
    filename: path.join(dir, "probe-consumer.ts"),
    plugins: [
      [
        stylexBabelPlugin,
        {
          dev: false,
          runtimeInjection: false,
          treeshakeCompensation: true,
          unstable_moduleResolution: { rootDir: dir, type: "commonJS" },
        },
      ],
    ],
    presets: [["@babel/preset-typescript", { onlyRemoveTypeImports: true }]],
  });

  if (!transformed?.code) {
    throw new Error("probe transform produced no output");
  }

  // SAFETY: @stylexjs/babel-plugin attaches collected rules at metadata.stylex.
  const meta = transformed.metadata as
    | { stylex?: Parameters<typeof stylexBabelPlugin.processStylexRules>[0] }
    | undefined;

  const consumerCss = stylexBabelPlugin.processStylexRules(meta?.stylex ?? [], {
    useLayers: true,
  });

  record(
    "consumer-layers",
    consumerCss.includes("@layer"),
    "consumer CSS is layered"
  );
  record(
    "consumer-no-bump",
    !consumerCss.includes(":not(#"),
    "no specificity bumps"
  );

  const primaryVar = run(
    [
      "bun",
      "-e",
      'import { colors } from "coatx/tokens.stylex"; console.log(String(colors.primary));',
    ],
    dir
  );

  const varName =
    /^var\((?<name>--[^,)]+)/u.exec(primaryVar.stdout)?.groups?.name ?? "";

  record(
    "consumer-var-hash",
    varName !== "" && consumerCss.includes(`${varName}:oklch(0.62 0.21 255)`),
    varName === ""
      ? "could not read token var"
      : `${varName} override matches dist hash`
  );
  record(
    "consumer-compose",
    consumerCss.includes("border-radius:0"),
    "composed square wins"
  );

  const probePath = path.join(dir, "probe-compiled.mjs");
  await writeFile(
    probePath,
    `${transformed.code}\nconst probeOut = squareButton();\nif (typeof probeOut !== "string") { throw new Error("squareButton() must return a class string"); }\nconsole.log(probeOut);\n`
  );

  const probeRun = run(["bun", probePath], dir);

  const probeClasses = probeRun.stdout.split(" ").filter(Boolean);

  const borderWinner = cascadeWinner(
    [distCss, consumerCss],
    probeClasses,
    "border-radius"
  );

  // Both sheets share StyleX's priority layers, and StyleX gives identical
  // declarations identical class names, so the winning `border-radius:0` atom
  // may come from either sheet; what matters is that the composed value wins.
  record(
    "consumer-cascade",
    borderWinner?.value === "0",
    borderWinner
      ? `border-radius=${borderWinner.value} from sheet ${borderWinner.sheet}`
      : "no winner"
  );

  return { consumerCss, probeClasses };
};

const guardNoCasts = async (consumers: string): Promise<void> => {
  const fixtureFiles = [
    "react.ts",
    "preact.ts",
    "solid.ts",
    "vue.ts",
    "vanilla.ts",
    "ilha.ts",
    "svelte/render.ts",
    "svelte/component.svelte",
    "astro/src/pages/index.astro",
  ];

  const reads = await Promise.all(
    fixtureFiles.map(async (file) => ({
      file,
      src: await readFile(path.join(consumers, file), "utf-8"),
    }))
  );

  const flagged = reads.filter(({ src }) => /\bas\b/u.test(src));

  for (const { file } of flagged) {
    record(`no-cast:${file}`, false, "fixture contains a cast");
  }

  if (flagged.length === 0) {
    record("no-cast", true, `${fixtureFiles.length} fixtures cast-free`);
  }
};

const checkTarget = (
  name: string,
  expectedTokens: string[],
  typecheckCmd: string[],
  typecheckCwd: string,
  runCmd: string[],
  runCwd: string,
  extraAssert?: (html: string) => { ok: boolean; detail: string }
): void => {
  const typed = run(typecheckCmd, typecheckCwd);

  record(
    `${name}:typecheck`,
    typed.exitCode === 0,
    typed.exitCode === 0
      ? "clean"
      : typed.stderr.slice(-800) || typed.stdout.slice(-800)
  );

  if (typed.exitCode !== 0) {
    return;
  }

  const rendered = run(runCmd, runCwd);
  const missing = expectedTokens.filter((t) => !rendered.stdout.includes(t));
  const tokensOk = rendered.exitCode === 0 && missing.length === 0;

  record(
    `${name}:render`,
    tokensOk,
    tokensOk
      ? `${expectedTokens.length} class tokens in SSR HTML`
      : `exit ${rendered.exitCode}, missing ${missing.slice(0, 3).join(",") || "n/a"} ${rendered.stderr.slice(-300)}`
  );

  if (tokensOk && extraAssert) {
    const asserted = extraAssert(rendered.stdout);

    record(`${name}:assert`, asserted.ok, asserted.detail);
  }
};

const checkAstro = async (
  consumers: string,
  expectedTokens: string[]
): Promise<void> => {
  const astroDir = path.join(consumers, "astro");
  const astroChecked = run(["bun", "x", "astro", "check"], astroDir);

  record(
    "astro:typecheck",
    astroChecked.exitCode === 0,
    astroChecked.exitCode === 0
      ? "clean"
      : astroChecked.stderr.slice(-800) || astroChecked.stdout.slice(-800)
  );

  if (astroChecked.exitCode !== 0) {
    return;
  }

  const astroBuilt = run(["bun", "x", "astro", "build"], astroDir);

  if (astroBuilt.exitCode !== 0) {
    record(
      "astro:render",
      false,
      astroBuilt.stderr.slice(-800) || astroBuilt.stdout.slice(-800)
    );

    return;
  }

  const html = await readFile(
    path.join(astroDir, "dist", "index.html"),
    "utf-8"
  );

  const missing = expectedTokens.filter((t) => !html.includes(t));

  record(
    "astro:render",
    missing.length === 0,
    missing.length === 0
      ? `${expectedTokens.length} class tokens in static HTML`
      : `missing ${missing.slice(0, 3).join(",")}`
  );
};

const matrix = async (): Promise<void> => {
  const { dir, consumers } = await prepareWorkspace();
  const { expectedTokens, distCss } = await readTarballContext(dir);

  await verifyStylexConsumer(dir, distCss);
  await guardNoCasts(consumers);

  checkTarget(
    "react",
    expectedTokens,
    [...TSC_BASE, "--jsx", "react-jsx", "react.ts"],
    consumers,
    ["bun", "react.ts"],
    consumers,
    (html) => ({
      ok: html.includes('class="') && !html.includes("className="),
      detail: "direct className prop, no leakage",
    })
  );
  checkTarget(
    "preact",
    expectedTokens,
    [...TSC_BASE, "preact.ts"],
    consumers,
    ["bun", "preact.ts"],
    consumers
  );
  checkTarget(
    "solid",
    expectedTokens,
    [...TSC_BASE, "--lib", "es2022,dom", "solid.ts"],
    consumers,
    ["bun", "--conditions=browser", "solid.ts"],
    consumers
  );
  checkTarget(
    "vue",
    expectedTokens,
    [...TSC_BASE, "vue.ts"],
    consumers,
    ["bun", "vue.ts"],
    consumers
  );
  checkTarget(
    "vanilla",
    expectedTokens,
    [...TSC_BASE, "vanilla.ts"],
    consumers,
    ["bun", "vanilla.ts"],
    consumers,
    (html) => ({
      ok: html.startsWith("<button") && html.endsWith("</button>"),
      detail: "plain HTML string",
    })
  );
  checkTarget(
    "ilha",
    expectedTokens,
    [...TSC_BASE, "ilha.ts"],
    consumers,
    ["bun", "ilha.ts"],
    consumers
  );
  checkTarget(
    "svelte",
    expectedTokens,
    ["bun", "x", "svelte-check", "--tsconfig", "svelte/tsconfig.json"],
    consumers,
    ["bun", "svelte/render.ts"],
    consumers
  );
  await checkAstro(consumers, expectedTokens);

  const failed = results.filter((r) => !r.ok);

  console.log(
    `\nconsumer-matrix: ${results.length - failed.length}/${results.length} green`
  );

  if (failed.length > 0) {
    process.exit(1);
  }
};

await matrix();
