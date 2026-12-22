import { spawn } from "node:child_process";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { applyExamples, resolveExamples } from "../../../scripts/apply-example.ts";
import { examplesDir, packageJsonPath, templateDir } from "./paths.ts";
import {
  assertTemplateExamples,
  isRecord,
  isTemplate,
  templateHasExamples,
  type AddOptions,
  type CreateOptions,
  type Template,
} from "./schemas.ts";
import {
  CliError,
  commandExists,
  copyTemplateTree,
  displayName,
  fileExists,
  info,
  readJsonFile,
  restoreGitignores,
  runCommand,
  sanitizePackageName,
  writeJsonFile,
} from "./util.ts";

export const VICE_JSON_SCHEMA_URL = "https://ryuzcorp.com/vice/schemas/vice.json";

async function cliVersion(): Promise<string> {
  try {
    const pkg = await readJsonFile<{ version?: unknown }>(packageJsonPath());
    if (typeof pkg.version === "string" && pkg.version.length > 0) return pkg.version;
  } catch {
    // A bundled dist without a sibling package.json still works.
  }
  return "0.0.0-dev";
}

export interface ViceJson {
  $schema: string;
  template: Template;
  examples: string[];
  version: string;
}

async function readViceJson(dir: string): Promise<ViceJson | null> {
  const file = path.join(dir, "vice.json");
  if (!(await fileExists(file))) return null;
  const raw = await readJsonFile<Record<string, unknown>>(file);
  if (!isTemplate(raw["template"])) return null;
  const examples = Array.isArray(raw["examples"])
    ? raw["examples"].filter((e) => typeof e === "string")
    : [];
  return {
    $schema: typeof raw["$schema"] === "string" ? raw["$schema"] : VICE_JSON_SCHEMA_URL,
    template: raw["template"],
    examples,
  };
}

/** vice.json in oxfmt's JSON style (scalar arrays stay on one line), so a
 * created project's `bun run check` passes its `oxfmt --check`. */
async function writeViceJson(dir: string, value: ViceJson): Promise<void> {
  const examples =
    value.examples.length === 0
      ? "[]"
      : `[${value.examples.map((example) => JSON.stringify(example)).join(", ")}]`;
  await writeFile(
    path.join(dir, "vice.json"),
    `{\n  "$schema": ${JSON.stringify(value.$schema)},\n  "template": ${JSON.stringify(value.template)},\n  "examples": ${examples},\n  "version": ${JSON.stringify(value.version)}\n}\n`,
  );
}
async function packageHasDependency(dir: string, names: readonly string[]): Promise<boolean> {
  const pkgFile = path.join(dir, "package.json");
  if (!(await fileExists(pkgFile))) return false;
  let pkg: unknown;
  try {
    pkg = await readJsonFile<unknown>(pkgFile);
  } catch {
    return false;
  }
  if (!isRecord(pkg)) return false;
  for (const field of ["dependencies", "devDependencies"]) {
    const deps = pkg[field];
    if (isRecord(deps) && names.some((name) => typeof deps[name] === "string")) return true;
  }
  return false;
}

/** Template of an existing project: vice.json wins, then tree markers. */
export async function detectTemplate(dir: string, override?: Template): Promise<Template> {
  if (override) return override;
  const recorded = await readViceJson(dir);
  if (recorded) return recorded.template;
  if (await fileExists(path.join(dir, "astro.config.mjs"))) return "website";
  if (await fileExists(path.join(dir, "pages", "_nav.ts"))) return "app";
  if (await packageHasDependency(dir, ["@typeonce/ritmo-browser", "@typeonce/ritmo"]))
    return "game";
  throw new CliError(
    `cannot detect the template of ${dir}: no vice.json, astro.config.mjs, pages/_nav.ts, or ritmo dependency — pass --template app|website|game`,
  );
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Rewrite package.json name, brand.json name, and the worker name. */
async function personalize(
  dir: string,
  pkgName: string,
  humanName: string,
  oldName: string,
): Promise<void> {
  const pkgFile = path.join(dir, "package.json");
  const pkg = await readJsonFile<Record<string, unknown>>(pkgFile);
  await writeJsonFile(pkgFile, { ...pkg, name: pkgName });

  const brandFile = path.join(dir, "brand.json");
  if (await fileExists(brandFile)) {
    const brand = await readJsonFile<Record<string, unknown>>(brandFile);
    await writeJsonFile(brandFile, { ...brand, name: humanName });
  }

  const configFile = path.join(dir, "void.config.ts");
  if (await fileExists(configFile)) {
    const config = await readFile(configFile, "utf8");
    const renamed = config.replace(
      new RegExp(`name:\\s*"${escapeRegExp(oldName)}"`),
      `name: "${pkgName}"`,
    );
    if (renamed !== config) await writeFile(configFile, renamed);
  }
}

export interface CreateResult {
  dir: string;
  template: Template;
  /** Resolved examples, requires first — the same order the engine applied. */
  examples: string[];
  files: string[];
  installed: boolean;
  git: boolean;
}
async function runInstall(pm: string, cwd: string, quiet: boolean): Promise<void> {
  if (!quiet) {
    await runCommand(pm, ["install"], cwd);
    return;
  }
  const { promise, resolve, reject } = Promise.withResolvers<void>();
  const child = spawn(pm, ["install"], { cwd, stdio: ["ignore", "pipe", "pipe"], shell: false });
  let log = "";
  child.stdout?.on("data", (chunk) => (log += String(chunk)));
  child.stderr?.on("data", (chunk) => (log += String(chunk)));
  child.on("error", (error) => reject(new CliError(`cannot run ${pm} install: ${error.message}`)));
  child.on("close", (code) => {
    if (code === 0) resolve();
    else
      reject(
        new CliError(
          `${pm} install failed with exit code ${code}\n${log.split("\n").slice(-20).join("\n")}`,
        ),
      );
  });
  await promise;
}

async function runGitInit(dir: string): Promise<void> {
  if (!(await commandExists("git"))) {
    info("warning: git not found, skipping git init");
    return;
  }
  await runCommand("git", ["init"], dir);
  await runCommand("git", ["add", "-A"], dir);
  await runCommand("git", ["commit", "-m", "Initial commit from create-vice"], dir);
}

export async function runCreate(
  options: CreateOptions,
  opts?: { quiet?: boolean },
): Promise<CreateResult> {
  const quiet = opts?.quiet ?? false;
  assertTemplateExamples(options.template, options.examples);
  const examplesTemplate = templateHasExamples(options.template) ? options.template : undefined;
  const dest = path.resolve(options.dir);
  if (await fileExists(dest)) {
    const entries = await readdir(dest);
    if (entries.length > 0) throw new CliError(`target ${dest} exists and is not empty`);
  }
  const src = templateDir(options.template);
  if (!quiet) info(`creating ${options.template} project in ${dest}`);
  await copyTemplateTree(src, dest);
  // The bundle ships `.gitignore` as `_gitignore` (npm strips dot-gitignore
  // files); restore before git init so the commit ignores build output.
  await restoreGitignores(dest);

  const oldPkg = await readJsonFile<{ name?: unknown }>(path.join(dest, "package.json"));
  const oldName = typeof oldPkg.name === "string" ? oldPkg.name : "";
  const pkgName = sanitizePackageName(dest);
  await personalize(dest, pkgName, displayName(dest), oldName);

  let files: string[] = [];
  if (options.examples.length > 0 && examplesTemplate !== undefined) {
    const result = await applyExamples({
      treeDir: dest,
      examplesDir: examplesDir(),
      names: options.examples,
      template: examplesTemplate,
    });
    files = result.files;
    if (!quiet)
      info(
        `applied examples: ${[...result.added, ...result.skipped].join(", ")} (${files.length} files)`,
      );
  }

  const resolved =
    options.examples.length > 0
      ? (await resolveExamples(examplesDir(), options.examples)).map((m) => m.name)
      : [];
  await writeViceJson(dest, {
    $schema: VICE_JSON_SCHEMA_URL,
    template: options.template,
    examples: resolved,
    version: await cliVersion(),
  });

  let installed = false;
  if (options.install) {
    if (await commandExists(options.pm)) {
      if (!quiet) info(`installing dependencies with ${options.pm}`);
      await runInstall(options.pm, dest, quiet);
      installed = true;
    } else {
      info(
        `warning: ${options.pm} not found, skipping install (run "${options.pm} install" by hand)`,
      );
    }
  }
  let git = false;
  if (options.git) {
    await runGitInit(dest);
    git = true;
  }
  return { dir: dest, template: options.template, examples: resolved, files, installed, git };
}

export interface AddResult {
  dir: string;
  template: Template;
  added: string[];
  skipped: string[];
  files: string[];
  nav: string[];
}

export async function runAdd(options: AddOptions, opts?: { quiet?: boolean }): Promise<AddResult> {
  const dir = path.resolve(options.dir);
  if (!(await fileExists(dir))) throw new CliError(`directory not found: ${dir}`);
  const template = await detectTemplate(dir, options.template);
  if (!templateHasExamples(template))
    throw new CliError(`the ${template} template has no examples`);
  const result = await applyExamples({
    treeDir: dir,
    examplesDir: examplesDir(),
    names: options.examples,
    template,
  });
  // An example may ship `_gitignore` (see create); restore it too.
  await restoreGitignores(dir);
  if (!opts?.quiet)
    info(
      `applied examples: ${[...result.added, ...result.skipped].join(", ")} (${result.files.length} files)`,
    );

  const previous = await readViceJson(dir);
  const resolved = (
    await resolveExamples(examplesDir(), [...(previous?.examples ?? []), ...options.examples])
  ).map((m) => m.name);
  await writeViceJson(dir, {
    $schema: VICE_JSON_SCHEMA_URL,
    template,
    examples: resolved,
    version: await cliVersion(),
  });
  return {
    dir,
    template,
    added: result.added,
    skipped: result.skipped,
    files: result.files,
    nav: result.nav,
  };
}
