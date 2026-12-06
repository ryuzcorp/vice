import { spawn } from "node:child_process";
import { cp, mkdir, readFile, readdir, rename, stat, writeFile } from "node:fs/promises";
import path from "node:path";

export class CliError extends Error {
  readonly exitCode: number;
  constructor(message: string, exitCode = 1) {
    super(message);
    this.exitCode = exitCode;
  }
}

/** Usage mistakes (unknown flags, missing args) exit 2; failures exit 1. */
export function usageError(message: string): CliError {
  return new CliError(message, 2);
}

export async function fileExists(file: string): Promise<boolean> {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

export async function readJsonFile<T>(file: string): Promise<T> {
  let raw: string;
  try {
    raw = await readFile(file, "utf8");
  } catch {
    throw new CliError(`cannot read ${file}`);
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    throw new CliError(`${file} is not valid JSON`);
  }
}

export async function writeJsonFile(file: string, value: unknown): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`);
}

/** Copy a template tree minus build output, installs, and lockfiles. */
const COPY_SKIP_DIRS: Record<string, true> = {
  node_modules: true,
  dist: true,
  out: true,
  ".astro": true,
  ".cache": true,
  ".cloudflare": true,
  ".wrangler": true,
  coverage: true,
  ".void": true,
};
const COPY_SKIP_FILES: Record<string, true> = {
  "bun.lock": true,
  "bun.lockb": true,
  "package-lock.json": true,
  "pnpm-lock.yaml": true,
  "yarn.lock": true,
  ".DS_Store": true,
};

export async function copyTemplateTree(src: string, dest: string): Promise<void> {
  if (!(await fileExists(src)))
    throw new CliError(
      `template not found: ${src} (run "bun run build" first to bundle templates)`,
    );
  await mkdir(dest, { recursive: true });
  await cp(src, dest, {
    recursive: true,
    filter: (s) => {
      const base = path.basename(s);
      if (s === src) return true;
      const rel = path.relative(src, s);
      const parts = rel.split(path.sep);
      if (parts.some((p) => COPY_SKIP_DIRS[p])) return false;
      if (COPY_SKIP_FILES[base]) return false;
      return true;
    },
  });
}

/** Rename every bundled `_gitignore` back to `.gitignore` (npm strips
 * dot-gitignore files from published tarballs, so the bundle ships them
 * under a name that survives). Runs on create and add, before git init. */
export async function restoreGitignores(root: string): Promise<void> {
  const entries = await readdir(root, { withFileTypes: true });
  entries.sort((a, b) => (a.name < b.name ? -1 : 1));
  for (const entry of entries) {
    const full = path.join(root, entry.name);
    if (entry.isDirectory()) await restoreGitignores(full);
    else if (entry.isFile() && entry.name === "_gitignore")
      await rename(full, path.join(root, ".gitignore"));
  }
}

export function runCommand(cmd: string, args: string[], cwd: string): Promise<void> {
  const { promise, resolve, reject } = Promise.withResolvers<void>();
  const child = spawn(cmd, args, { cwd, stdio: "inherit", shell: false });
  child.on("error", (error) => reject(new CliError(`cannot run ${cmd}: ${error.message}`)));
  child.on("close", (code) => {
    if (code === 0) resolve();
    else reject(new CliError(`${cmd} ${args.join(" ")} failed with exit code ${code}`));
  });
  return promise;
}

export function commandExists(cmd: string): Promise<boolean> {
  const { promise, resolve } = Promise.withResolvers<boolean>();
  const child = spawn(cmd, ["--version"], { stdio: "ignore", shell: false });
  child.on("error", () => resolve(false));
  child.on("close", (code) => resolve(code === 0));
  return promise;
}

/** Turn a directory name into an npm package name. */
export function sanitizePackageName(dir: string): string {
  const base = path.basename(path.resolve(dir));
  const cleaned = base
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-~.]/g, "")
    .replace(/^[.-]+/, "")
    .slice(0, 214);
  return cleaned || "vice-app";
}

/** Human display name from a directory: "my-app" stays "my-app". */
export function displayName(dir: string): string {
  return path.basename(path.resolve(dir)).trim() || "Vice App";
}

export function printJson(value: unknown): void {
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

export function info(message: string): void {
  process.stderr.write(`${message}\n`);
}
