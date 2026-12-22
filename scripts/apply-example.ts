// The one apply implementation: turn example names into file writes on an
// app tree. Outer's Rust engine (draft PR ryuzcorp/outer#250,
// crates/outer/src/examples/apply.rs) must produce byte-identical results
// on the same inputs, so the formatting rules below are exact and simple.
// The shared golden fixtures in scripts/apply-fixtures/ (a verbatim copy
// of crates/outer/tests/fixtures/apply/) pin the writes and every refusal
// message byte for byte.
//
// - A tree without the mandatory stack dependencies (`ilha`,
//   `@ilha/ui-sdk`, `coatx`) in `package.json` (missing or unparsable
//   counts as without) predates the VICE stack and refuses up front,
//   before any other check — even file-only examples would break its
//   pre-stack build.
// - Nav icons merge into the braces on the `// vice:nav-icons` line,
//   deduplicated and sorted byte-wise. New items insert just above the
//   `// vice:nav-items` line with the same indentation:
//   `{ href: "/x", label: "X", icon: Icon },`. An href already in the file
//   is skipped (nav is app-only: a website apply with nav refuses).
// - Each binding key writes one line above the `// vice:bindings` marker
//   with the marker's indentation:
//   `r2_buckets: [{ binding: "PHOTOS", bucket_name: "photos" }],`
//   A binding object serialises as `{ k: "v", ... }` with its keys sorted
//   byte-wise; binding keys insert in byte-wise order per example. A key
//   already in the file skips when its normalised value is equal, refuses
//   when it differs.
// - Migrations renumber to the next free numbers after the tree's highest
//   existing `db/migrations/NNNN_*.sql`, keeping relative order.
// - `dependencies` is not supported: an example.json carrying it is
//   rejected, and neither engine touches package.json (merging it
//   needs order-preserving edits neither engine does; re-serialising
//   would reorder the user's file). `package.json` is still read: the
//   tree must carry the `ilha`, `@ilha/ui-sdk`, and `coatx` dependencies
//   (see LEGACY_APP_REFUSAL), or the apply refuses up front.
// - `packages` declares minimum template-package versions
//   (`{ coatx: ">=0.1.0-beta.3" }`): before writing anything, each
//   resolved example's minimums are checked against the app's installed
//   versions — authoritatively the resolved version from `bun.lock`
//   (bun writes trailing commas, so the lock parses as JSONC),
//   falling back to the `package.json` range's lower bound only when
//   there is no usable lockfile (and saying so). A shortfall refuses with
//   the package, the required and found versions, and how to upgrade.
// Validate everything first, then write: a refusal leaves the tree
// untouched. `check-examples.ts` drives this for every example and the
// combined cases; `apply-example.test.ts` pins the behaviour.
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export class ApplyError extends Error {}

export interface ExampleNavItem {
  href: string;
  label: string;
  icon: string;
}

export interface ExampleMeta {
  name: string;
  title: string;
  summary: string;
  template: "app" | "website";
  requires?: string[];
  nav?: ExampleNavItem[];
  bindings?: Record<string, Record<string, string>[]>;
  /** Minimum template-package versions, e.g. `{ coatx: ">=0.1.0-beta.3" }`. */
  packages?: Record<string, string>;
}

export interface ApplyRequest {
  /** App tree to modify in place. */
  treeDir: string;
  /** Directory holding one sub-directory per example. */
  examplesDir: string;
  /** Requested example names; `requires` resolve depth-first before them. */
  names: string[];
  /** Template of the app tree; examples for the other template refuse. */
  template: "app" | "website";
}

export interface ApplyResult {
  /** Resolved examples that had files to copy, requires first. */
  added: string[];
  /** Resolved examples already fully present (every copied file identical). */
  skipped: string[];
  /** Tree-relative paths written, byte-wise order (copies plus nav/config edits). */
  files: string[];
  /** Nav hrefs inserted into `pages/_nav.ts`. */
  nav: string[];
}

const NAME_RE = /^[a-z0-9][a-z0-9-]{0,38}[a-z0-9]$/;
const ICON_RE = /^[A-Z][A-Za-z0-9]{1,40}$/;
const PACKAGE_RE = /^(@[a-z0-9~][a-z0-9._~-]*\/)?[a-z0-9~][a-z0-9._~-]*$/;
const BINDING_KEYS: Record<string, true> = { d1_databases: true, r2_buckets: true };
const DOC_FILES: Record<string, true> = { "example.json": true, "README.md": true };
const NAV_FILE = "pages/_nav.ts";
const CONFIG_FILE = "void.config.ts";
const NAV_ICONS_TAG = "vice:nav-icons";
const NAV_ITEMS_TAG = "vice:nav-items";
const BINDINGS_TAG = "vice:bindings";
const MIGRATION_RE = /^db\/migrations\/\d+_(.+)\.sql$/;
const TREE_MIGRATION_RE = /^(\d+)_.*\.sql$/;
const MAX_DEPTH = 3;

// Minimum versions (`example.json "packages"`): semver with prereleases,
// shared byte-for-byte with Outer's Rust engine. Supported requirements
// are `>=`, `>`, `<=`, `<`, `=`, and a bare exact version.
export type SemVer = { major: number; minor: number; patch: number; prerelease: (number | string)[] };

const VERSION_RE = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;

export function parseVersion(text: string): SemVer | null {
  const match = VERSION_RE.exec(text.trim());
  if (!match) return null;
  const num = (part: string): number | null => {
    if (part.length > 1 && part.startsWith("0")) return null;
    const n = Number(part);
    return Number.isSafeInteger(n) ? n : null;
  };
  const major = num(match[1]!);
  const minor = num(match[2]!);
  const patch = num(match[3]!);
  if (major === null || minor === null || patch === null) return null;
  const prerelease: (number | string)[] = [];
  if (match[4] !== undefined) {
    for (const id of match[4].split(".")) {
      if (/^\d+$/.test(id)) {
        if (id.length > 1 && id.startsWith("0")) return null;
        prerelease.push(Number(id));
      } else {
        prerelease.push(id);
      }
    }
  }
  return { major, minor, patch, prerelease };
}

export function compareVersions(a: SemVer, b: SemVer): number {
  for (const [x, y] of [[a.major, b.major], [a.minor, b.minor], [a.patch, b.patch]] as const) {
    if (x !== y) return x < y ? -1 : 1;
  }
  if (a.prerelease.length === 0 && b.prerelease.length === 0) return 0;
  if (a.prerelease.length === 0) return 1;
  if (b.prerelease.length === 0) return -1;
  for (let i = 0; i < Math.max(a.prerelease.length, b.prerelease.length); i++) {
    const x = a.prerelease[i];
    const y = b.prerelease[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    if (typeof x === "number" && typeof y === "number") {
      if (x !== y) return x < y ? -1 : 1;
    } else if (typeof x === "number") {
      return -1;
    } else if (typeof y === "number") {
      return 1;
    } else if (x !== y) {
      return x < y ? -1 : 1;
    }
  }
  return 0;
}

export type RequirementOp = ">=" | ">" | "<=" | "<" | "=";

export function parseRequirement(text: string): { op: RequirementOp; version: SemVer } | null {
  const trimmed = text.trim();
  const match = /^(>=|>|<=|<|=)?\s*(.+)$/.exec(trimmed);
  if (!match) return null;
  const version = parseVersion(match[2]!);
  if (!version) return null;
  return { op: (match[1] ?? "=") as RequirementOp, version };
}

function satisfies(installed: SemVer, req: { op: RequirementOp; version: SemVer }): boolean {
  const ord = compareVersions(installed, req.version);
  switch (req.op) {
    case ">=": return ord >= 0;
    case ">": return ord > 0;
    case "<=": return ord <= 0;
    case "<": return ord < 0;
    case "=": return ord === 0;
  }
}

/// The range's lower bound: the first `X.Y.Z[-pre]` in the string, so
/// `^0.1.0-beta.2` and `>=0.1.0-beta.2 <0.2.0` both yield `0.1.0-beta.2`.
export function lowerBound(range: string): SemVer | null {
  const match = /(\d+\.\d+\.\d+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)/.exec(range);
  return match ? parseVersion(match[1]!) : null;
}

/// `bun.lock` with bun's trailing commas removed, so it parses as strict
/// JSON. String-aware: a comma inside a string value is kept.
export function stripTrailingCommas(text: string): string {
  let out = "";
  let inString = false;
  let escaped = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (inString) {
      out += ch;
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }
    if (ch === ",") {
      let j = i + 1;
      while (j < text.length && /\s/.test(text[j]!)) j++;
      if (text[j] === "}" || text[j] === "]") continue;
    }
    out += ch;
  }
  return out;
}

function reinstallAdvice(): string {
  return `reinstall: "bun install" on the CLI, or commit the package.json change and ship on Outer (the deploy refreshes bun.lock)`;
}

/// The app's installed version of `pkg`: authoritatively the resolved
/// version from `bun.lock`'s `packages` map (`"<name>": ["<name>@<version>",
/// ...]`), falling back to the `package.json` range's lower bound only
/// when there is no usable lockfile.
export function installedVersion(
  packageJson: Record<string, unknown> | null,
  bunLock: unknown,
  pkgName: string,
): { version: SemVer; raw: string; fromLock: boolean } | { missing: true } | { bad: string; fromLock: boolean } {
  const text = (version: SemVer): string =>
    `${version.major}.${version.minor}.${version.patch}${version.prerelease.length > 0 ? `-${version.prerelease.join(".")}` : ""}`;
  let range: string | null = null;
  if (packageJson) {
    for (const section of ["dependencies", "devDependencies"]) {
      const deps = packageJson[section];
      if (typeof deps === "object" && deps !== null && !Array.isArray(deps)) {
        const value = (deps as Record<string, unknown>)[pkgName];
        if (typeof value === "string") range = value;
      }
    }
  }
  if (typeof bunLock === "object" && bunLock !== null && !Array.isArray(bunLock)) {
    const packages = (bunLock as Record<string, unknown>)["packages"];
    if (typeof packages === "object" && packages !== null && !Array.isArray(packages)) {
      const entry = (packages as Record<string, unknown>)[pkgName];
      if (Array.isArray(entry) && typeof entry[0] === "string") {
        const pinned = entry[0] as string;
        const at = pinned.lastIndexOf("@");
        const raw = at < 0 ? pinned : pinned.slice(at + 1);
        // A scoped key ("@ilha/ui-sdk") pins "@ilha/ui-sdk@<version>":
        // the version follows the last "@", like the lookup key itself.
        const version = parseVersion(raw);
        if (!version) return { bad: raw, fromLock: true };
        return { version, raw: text(version), fromLock: true };
      }
      // The lockfile exists but resolves nothing for this package: the
      // package.json range (if any) is not installed.
      return { missing: true };
    }
  }
  if (range === null) return { missing: true };
  const bound = lowerBound(range);
  if (!bound) return { missing: true };
  return { version: bound, raw: text(bound), fromLock: false };
}

/// Refuse when any resolved example's `packages` minimums exceed the app's
/// installed versions. Checked for every resolved example (not just the
/// fresh ones), in resolution order with package names in byte-wise order,
/// so both engines refuse the same example and package first.
export async function checkPackages(treeDir: string, resolved: ExampleMeta[]): Promise<void> {
  let packageJson: Record<string, unknown> | null = null;
  try {
    const parsed: unknown = JSON.parse(await readFile(path.join(treeDir, "package.json"), "utf8"));
    if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed))
      packageJson = parsed as Record<string, unknown>;
  } catch {
    // Missing or unparsable: the legacy gate already refused, and a
    // "packages" check without it can only say the package is missing.
  }
  // bun.lock parses as JSONC: bun writes trailing commas throughout.
  let bunLock: unknown = null;
  try {
    bunLock = JSON.parse(stripTrailingCommas(await readFile(path.join(treeDir, "bun.lock"), "utf8")));
  } catch {
    bunLock = null;
  }
  for (const meta of resolved) {
    const required = meta.packages ?? {};
    for (const pkg of Object.keys(required).sort()) {
      const reqText = required[pkg]!;
      const req = parseRequirement(reqText);
      if (!req) fail(`example "${meta.name}": example.json "packages.${pkg}" must be a ">=" range or exact version, got ${JSON.stringify(reqText)}`);
      const found = installedVersion(packageJson, bunLock, pkg);
      if ("missing" in found) {
        const inPackageJson =
          packageJson !== null &&
          ["dependencies", "devDependencies"].some((section) => {
            const deps = packageJson![section];
            return typeof deps === "object" && deps !== null && !Array.isArray(deps) && typeof (deps as Record<string, unknown>)[pkg] === "string";
          });
        if (inPackageJson)
          fail(`example "${meta.name}" needs ${pkg} ${reqText} but bun.lock has no resolved version for ${pkg} (package.json lists it, so the lockfile is stale). Regenerate the lockfile — "bun install" on the CLI, or ship on Outer (the deploy refreshes bun.lock) — then retry.`);
        fail(`example "${meta.name}" needs ${pkg} ${reqText} but this app does not list ${pkg} in package.json dependencies. Add "${pkg}": "${reqText}" to package.json dependencies, then ${reinstallAdvice()}.`);
      }
      if ("bad" in found)
        fail(`example "${meta.name}" needs ${pkg} ${reqText} but this app's installed ${pkg} version ${JSON.stringify(found.bad)} (from bun.lock) is not valid semver. Bump "${pkg}" in package.json, then ${reinstallAdvice()}.`);
      if (!satisfies(found.version, req)) {
        const source = found.fromLock
          ? "(from bun.lock)"
          : "(from package.json: there is no bun.lock, so this is the range's lower bound)";
        fail(`example "${meta.name}" needs ${pkg} ${reqText} but this app has ${pkg} ${found.raw} ${source}. Bump "${pkg}" in package.json, then ${reinstallAdvice()}.`);
      }
    }
  }
}
function fail(message: string): never {
  throw new ApplyError(message);
}

async function pathExists(file: string): Promise<boolean> {
  try {
    await readFile(file);
    return true;
  } catch {
    return false;
  }
}

export async function loadExampleMeta(examplesDir: string, name: string): Promise<ExampleMeta> {
  const dir = path.join(examplesDir, name);
  if (!(await pathExists(path.join(dir, "example.json")))) fail(`unknown example "${name}"`);
  let raw: unknown;
  try {
    raw = JSON.parse(await readFile(path.join(dir, "example.json"), "utf8"));
  } catch (error) {
    fail(`example "${name}": example.json is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
  // Boundary check once; below reads named fields off the asserted shape.
  if (typeof raw !== "object" || raw === null || Array.isArray(raw))
    fail(`example "${name}": example.json must be a JSON object`);
  const json = raw as Record<string, unknown>;
  if (typeof json["name"] !== "string" || !NAME_RE.test(json["name"]))
    fail(`example "${name}": example.json "name" must match ${NAME_RE}`);
  if (json["name"] !== name) fail(`example "${name}": example.json "name" must equal the directory name`);
  if (json["template"] !== "app" && json["template"] !== "website")
    fail(`example "${name}": example.json "template" must be "app" or "website"`);
  if (typeof json["title"] !== "string" || json["title"].length === 0)
    fail(`example "${name}": example.json "title" must be a non-empty string`);
  if (typeof json["summary"] !== "string" || json["summary"].length === 0)
    fail(`example "${name}": example.json "summary" must be a non-empty string`);
  if (json["dependencies"] !== undefined)
    fail(`example "${name}": example.json "dependencies" is not supported (examples ship files only; add_example never touches package.json)`);
  const meta: ExampleMeta = {
    name,
    title: json["title"],
    summary: json["summary"],
    template: json["template"],
  };
  if (json["packages"] !== undefined) {
    const packagesJson = json["packages"];
    if (typeof packagesJson !== "object" || packagesJson === null || Array.isArray(packagesJson))
      fail(`example "${name}": example.json "packages" must be an object of package name to minimum version`);
    meta.packages = {};
    for (const [pkg, req] of Object.entries(packagesJson as Record<string, unknown>)) {
      if (!PACKAGE_RE.test(pkg))
        fail(`example "${name}": example.json "packages" has a bad package name ${JSON.stringify(pkg)}`);
      if (typeof req !== "string" || parseRequirement(req) === null)
        fail(`example "${name}": example.json "packages.${pkg}" must be a ">=" range or exact version, got ${JSON.stringify(req)}`);
      meta.packages[pkg] = req;
    }
  }
  if (json["requires"] !== undefined) {
    const requiresJson = json["requires"];
    if (!Array.isArray(requiresJson) || !requiresJson.every((r) => typeof r === "string" && NAME_RE.test(r)))
      fail(`example "${name}": example.json "requires" must be an array of example names`);
    const requires = requiresJson as string[];
    if (new Set(requires).size !== requires.length) fail(`example "${name}": example.json "requires" lists a duplicate`);
    if (requires.includes(name)) fail(`example "${name}": example.json "requires" must not list itself`);
    meta.requires = [...requires];
  }
  if (json["nav"] !== undefined) {
    if (!Array.isArray(json["nav"])) fail(`example "${name}": example.json "nav" must be an array`);
    const seen = new Set<string>();
    meta.nav = (json["nav"] as unknown[]).map((item, i) => {
      const entry = item as Record<string, unknown>;
      if (typeof item !== "object" || item === null || typeof entry["href"] !== "string" || typeof entry["label"] !== "string" || typeof entry["icon"] !== "string")
        fail(`example "${name}": example.json "nav[${i}]" must be { href, label, icon } strings`);
      if (!entry["href"].startsWith("/")) fail(`example "${name}": example.json "nav[${i}].href" must start with "/"`);
      if (!ICON_RE.test(entry["icon"]))
        fail(`example "${name}": example.json "nav[${i}].icon" must match ${ICON_RE}`);
      if (seen.has(entry["href"])) fail(`example "${name}": example.json "nav" lists a duplicate href`);
      seen.add(entry["href"]);
      return { href: entry["href"], label: entry["label"], icon: entry["icon"] };
    });
  }
  if (json["bindings"] !== undefined) {
    const bindingsJson = json["bindings"];
    if (typeof bindingsJson !== "object" || bindingsJson === null || Array.isArray(bindingsJson))
      fail(`example "${name}": example.json "bindings" must be an object`);
    meta.bindings = {};
    for (const [key, value] of Object.entries(bindingsJson as Record<string, unknown>)) {
      if (!BINDING_KEYS[key]) fail(`example "${name}": example.json "bindings" only allows d1_databases and r2_buckets`);
      if (!Array.isArray(value) || value.length === 0) fail(`example "${name}": example.json "bindings.${key}" must be a non-empty array`);
      meta.bindings[key] = (value as unknown[]).map((binding, i) => {
        const record = binding as Record<string, unknown>;
        if (typeof binding !== "object" || binding === null || Object.keys(record).length === 0)
          fail(`example "${name}": example.json "bindings.${key}[${i}]" must be a non-empty object`);
        for (const [k, v] of Object.entries(record)) {
          if (typeof v !== "string") fail(`example "${name}": example.json "bindings.${key}[${i}].${k}" must be a string`);
        }
        return record as Record<string, string>;
      });
    }
  }
  return meta;
}

// Tree-relative copy source paths for an example, sorted. README.md and
// example.json are docs, never app files. Symlinks refuse: the tree must
// hold exactly what the example ships.
async function collectCopyFiles(examplesDir: string, name: string): Promise<{ rel: string; abs: string }[]> {
  const out: { rel: string; abs: string }[] = [];
  async function walk(dir: string, rel: string): Promise<void> {
    for (const entry of (await readdir(dir, { withFileTypes: true })).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      const entryRel = rel === "" ? entry.name : `${rel}/${entry.name}`;
      const abs = path.join(dir, entry.name);
      if (entry.isSymbolicLink()) fail(`example "${name}": ${entryRel} is a symlink (examples ship plain files only)`);
      if (entry.isDirectory()) {
        await walk(abs, entryRel);
      } else if (entry.isFile()) {
        if (!DOC_FILES[entryRel]) out.push({ rel: entryRel, abs });
      }
    }
  }
  await walk(path.join(examplesDir, name), "");
  return out;
}
/// The mandatory VICE stack: every scaffolded app carries all three, every
/// UI component comes from `@ilha/ui-sdk`, and all styling goes through
/// `coatx`. Both engines check these exact names in this exact order.
const STACK_DEPENDENCIES = ["ilha", "@ilha/ui-sdk", "coatx"] as const;

const LEGACY_APP_REFUSAL = `this app predates the VICE stack: package.json does not list the mandatory ilha + @ilha/ui-sdk + coatx dependencies, so examples can't be applied. Copy the example's files by hand instead.`;

/// Whether `treeDir` proves it is a VICE app: its `package.json` names
/// every stack dependency (`ilha`, `@ilha/ui-sdk`, `coatx`) in
/// `dependencies` or `devDependencies`. A missing or unparsable
/// `package.json` proves nothing, so it refuses too.
async function hasStackDependencies(treeDir: string): Promise<boolean> {
  let raw: string;
  try {
    raw = await readFile(path.join(treeDir, "package.json"), "utf8");
  } catch {
    return false;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return false;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return false;
  const pkg = parsed as Record<string, unknown>;
  const sections = ["dependencies", "devDependencies"].map((section) => {
    const deps = pkg[section];
    return typeof deps === "object" && deps !== null && !Array.isArray(deps)
      ? (deps as Record<string, unknown>)
      : null;
  });
  return STACK_DEPENDENCIES.every((name) => sections.some((deps) => deps !== null && name in deps));
}
async function exampleNames(examplesDir: string): Promise<string[]> {
  try {
    return (await readdir(examplesDir, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
  } catch {
    return [];
  }
}

// Resolve `names` depth-first: requires come first, each example once.
// Refuses cycles and chains deeper than 3.
export async function resolveExamples(examplesDir: string, names: string[]): Promise<ExampleMeta[]> {
  const metas = new Map<string, ExampleMeta>();
  const resolved: ExampleMeta[] = [];
  const done = new Set<string>();
  async function meta(name: string): Promise<ExampleMeta> {
    let m = metas.get(name);
    if (!m) {
      m = await loadExampleMeta(examplesDir, name);
      metas.set(name, m);
    }
    return m;
  }
  async function visit(name: string, chain: string[]): Promise<void> {
    if (done.has(name)) return;
    if (chain.includes(name)) fail(`requires cycle: ${[...chain, name].join(" -> ")}`);
    if (chain.length >= MAX_DEPTH) fail(`requires chain deeper than ${MAX_DEPTH}: ${[...chain, name].join(" -> ")}`);
    const m = await meta(name);
    for (const dep of m.requires ?? []) {
      if (!(await pathExists(path.join(examplesDir, dep, "example.json")))) fail(`example "${name}" requires unknown example "${dep}"`);
      await visit(dep, [...chain, name]);
    }
    done.add(name);
    resolved.push(m);
  }
  for (const name of names) {
    if (!(await pathExists(path.join(examplesDir, name, "example.json"))))
      fail(`unknown example "${name}"; pick one of: ${(await exampleNames(examplesDir)).join(", ")}`);
    await visit(name, []);
  }
  return resolved;
}

function migrationSuffix(rel: string): string | null {
  const match = MIGRATION_RE.exec(rel);
  return match ? match[1]! : null;
}

async function highestMigration(treeDir: string): Promise<number> {
  const dir = path.join(treeDir, "db/migrations");
  let entries: string[];
  try {
    entries = await readdir(dir);
  } catch {
    return 0;
  }
  let max = 0;
  for (const entry of entries) {
    const match = TREE_MIGRATION_RE.exec(entry);
    if (match) max = Math.max(max, parseInt(match[1]!, 10));
  }
  return max;
}

// oxfmt's print width: a binding line past this width is wrapped, so the
// engine emits the wrapped form directly and applied trees stay fmt-clean.
const BINDING_PRINT_WIDTH = 100;

function bindingValue(key: string, bindings: Record<string, string>[], indent: string): string {
  const one = (binding: Record<string, string>) =>
    `{ ${Object.entries(binding)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([k, v]) => `${k}: "${v}"`)
      .join(", ")} }`;
  const single = `[${bindings.map(one).join(", ")}]`;
  if (`${indent}${key}: ${single},`.length <= BINDING_PRINT_WIDTH) return single;
  // oxfmt's expansion: one property per line, trailing commas throughout.
  const entryIndent = `${indent}  `;
  const propIndent = `${entryIndent}  `;
  const expanded = bindings
    .map(
      (binding) =>
        `${entryIndent}{\n${Object.entries(binding)
          .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
          .map(([k, v]) => `${propIndent}${k}: "${v}",`)
          .join("\n")}\n${entryIndent}},`,
    )
    .join("\n");
  return `[\n${expanded}\n${indent}]`;
}

/// Every `href: "..."` value on a line, tolerating spacing variants.
function scanHrefs(line: string): string[] {
  const out: string[] = [];
  let rest = line;
  for (;;) {
    const pos = rest.indexOf("href");
    if (pos === -1) break;
    rest = rest.slice(pos + 4);
    const colon = /^\s*:/.exec(rest);
    if (!colon) continue;
    const after = rest.slice(colon[0].length).trimStart();
    if (!after.startsWith('"')) continue;
    const end = after.indexOf('"', 1);
    if (end === -1) break;
    out.push(after.slice(1, end));
    rest = after.slice(end + 1);
  }
  return out;
}

/// `key` as an object key on `line`: word-boundary match followed by `:`.
function findKey(line: string, key: string): number | null {
  let from = 0;
  for (;;) {
    const pos = line.indexOf(key, from);
    if (pos === -1) return null;
    const before = pos === 0 ? "" : line[pos - 1]!;
    const beforeOk = pos === 0 || !/[A-Za-z0-9_$]/.test(before);
    if (beforeOk && line.slice(pos + key.length).trimStart().startsWith(":")) return pos;
    from = pos + 1;
  }
}

/// The value after `key:` in `lines`, from its `[` to the matching `]`,
/// if the key appears at all.
function findKeyValue(lines: string[], key: string): string | null {
  let start: number | null = null;
  for (let i = 0; i < lines.length; i++) {
    const pos = findKey(lines[i]!, key);
    if (pos !== null && lines[i]!.slice(pos).includes("[")) {
      start = i;
      break;
    }
  }
  if (start === null) return null;
  // Bracket-match from the first `[` on the key's line.
  let depth = 0;
  let begun = false;
  let value = "";
  for (let offset = 0; offset < lines.length - start; offset++) {
    const line = lines[start + offset]!;
    const from = offset === 0 ? line.indexOf("[") : 0;
    for (const c of line.slice(from < 0 ? 0 : from)) {
      if (c === "[") {
        depth += 1;
        begun = true;
      }
      if (begun) value += c;
      if (c === "]") {
        depth -= 1;
        if (begun && depth === 0) return value;
      }
    }
    if (begun) value += "\n";
  }
  return null;
}

/// Merge `items` into `navTs` at its marker lines, returning the updated
/// text and the inserted hrefs. A missing marker refuses with the manual step.
function editNav(navTs: string, items: ExampleNavItem[]): { updated: string; inserted: string[] } {
  const manual = (tag: string): never =>
    fail(
      `refusing to apply nav: ${NAV_FILE} has no // ${tag} marker (the nav was restructured). Add the nav lines by hand — see the example README "Without add_example"`,
    );
  const lines = navTs.split("\n");
  const iconsIdx = lines.findIndex((line) => line.includes(NAV_ICONS_TAG));
  if (iconsIdx === -1) manual(NAV_ICONS_TAG);
  const itemsIdx = lines.findIndex((line) => line.includes(NAV_ITEMS_TAG));
  if (itemsIdx === -1) manual(NAV_ITEMS_TAG);
  // Hrefs already in the file are skipped.
  const have = new Set(lines.flatMap(scanHrefs));
  const fresh = items.filter((item) => !have.has(item.href));
  if (fresh.length === 0) return { updated: navTs, inserted: [] };
  // Merge icons into the braces on the marker line, deduplicated + sorted.
  const iconsLine = lines[iconsIdx!]!;
  const open = iconsLine.indexOf("{");
  const close = iconsLine.indexOf("}");
  if (open === -1 || close === -1 || open >= close) manual(NAV_ICONS_TAG);
  const current = iconsLine
    .slice(open + 1, close)
    .split(/[,\s]+/)
    .filter((icon) => icon.length > 0);
  const merged = [...new Set([...current, ...fresh.map((item) => item.icon)])].sort();
  lines[iconsIdx!] = `${iconsLine.slice(0, open + 1)} ${merged.join(", ")} ${iconsLine.slice(close)}`;
  // Insert items above the marker at the marker's own indentation.
  const markerLine = lines[itemsIdx!]!;
  const indent = markerLine.slice(0, markerLine.length - markerLine.trimStart().length);
  lines.splice(
    itemsIdx,
    0,
    ...fresh.map((item) => `${indent}{ href: "${item.href}", label: "${item.label}", icon: ${item.icon} },`),
  );
  return { updated: lines.join("\n"), inserted: fresh.map((item) => item.href) };
}

/// Merge `bindings` into `config` at its marker line. An existing key
/// wins: skipped when equal, refused when different.
function editBindings(config: string, bindings: Record<string, Record<string, string>[]>, example: string): string {
  const lines = config.split("\n");
  const markerIdx = lines.findIndex((line) => line.includes(BINDINGS_TAG));
  if (markerIdx === -1)
    fail(
      `refusing to apply bindings: ${CONFIG_FILE} has no // ${BINDINGS_TAG} marker (the config was restructured). Add the bindings by hand — see the example README "Without add_example"`,
    );
  const markerLine = lines[markerIdx!]!;
  const indent = markerLine.slice(0, markerLine.length - markerLine.trimStart().length);
  const fresh: string[] = [];
  for (const key of Object.keys(bindings).sort()) {
    const rendered = `${key}: ${bindingValue(key, bindings[key]!, indent)},`;
    const have = findKeyValue(lines, key);
    if (have === null) {
      fresh.push(`${indent}${rendered}`);
    } else {
      // Compare bracket-to-bracket: the stored value against the rendered
      // entries, ignoring surrounding whitespace.
      const want = rendered.slice(rendered.indexOf("[") + 1).replace(/,+$/, "");
      if (have.replace(/\s+/g, "") !== `[${want}`.replace(/\s+/g, "")) {
        fail(
          `refusing to apply "${example}": ${CONFIG_FILE} already declares ${key} with a different value (existing entry wins: ${have.trim()})`,
        );
      }
    }
  }
  lines.splice(markerIdx, 0, ...fresh);
  return lines.join("\n");
}

export async function applyExamples(request: ApplyRequest): Promise<ApplyResult> {
  const { treeDir, examplesDir, names, template } = request;
  // The VICE gate first: a legacy tree refuses before any other check, so
  // even file-only examples name the hand-copy path.
  if (!(await hasStackDependencies(treeDir))) fail(LEGACY_APP_REFUSAL);
  const resolved = await resolveExamples(examplesDir, names);
  for (const meta of resolved) {
    if (meta.template !== template)
      fail(`example "${meta.name}" is for the ${meta.template} template and cannot apply to a ${template} app`);
  }
  const navSource = resolved.find((m) => (m.nav ?? []).length > 0);
  if (navSource && template !== "app")
    fail(`example "${navSource.name}" declares nav but the "${template}" template has no nav file`);
  // Minimum versions next: every resolved example's `packages` minimums
  // against the lockfile (or the range's lower bound without one), before
  // anything is staged — the same position as the Rust engine.
  await checkPackages(treeDir, resolved);
  // Partition into skipped (every non-migration file already identical in
  // the tree) and fresh, then plan the fresh writes sequentially, in
  // resolution order — the same flow as the Rust engine, so a refusal
  // names the same file with the same message.
  const skipped: string[] = [];
  const fresh: ExampleMeta[] = [];
  const copies = new Map<string, { rel: string; abs: string }[]>();
  for (const meta of resolved) {
    const files = await collectCopyFiles(examplesDir, meta.name);
    copies.set(meta.name, files);
    let present = true;
    for (const { rel, abs } of files) {
      if (migrationSuffix(rel) !== null) continue; // Migrations renumber, so they never count as applied.
      let treeContent: Buffer | null = null;
      try {
        treeContent = await readFile(path.join(treeDir, rel));
      } catch {
        present = false;
        break;
      }
      if (!treeContent.equals(await readFile(abs))) {
        present = false;
        break;
      }
    }
    if (present) skipped.push(meta.name);
    else fresh.push(meta);
  }
  if (fresh.length === 0) {
    const all = resolved.map((m) => m.name);
    fail(`${all.join(", ")} ${all.length === 1 ? "is" : "are"} already applied: every file matches, nothing to do`);
  }

  // Staged writes (rel → bytes) plus which example staged each path, so a
  // clash between two examples names both.
  const staged = new Map<string, { text: Buffer; example: string }>();

  // Copies first: plain files, then each example's migrations renumbered
  // against the running counter shared across every example in this apply.
  let nextMigration = (await highestMigration(treeDir)) + 1;
  for (const meta of fresh) {
    const plain: { rel: string; abs: string }[] = [];
    const migrations: { rel: string; abs: string }[] = [];
    for (const file of copies.get(meta.name)!) {
      if (migrationSuffix(file.rel) !== null) migrations.push(file);
      else plain.push(file);
    }
    for (const { rel, abs } of plain) {
      const text = await readFile(abs);
      let have: Buffer | null = null;
      try {
        have = await readFile(path.join(treeDir, rel));
      } catch {
        const written = staged.get(rel);
        if (written !== undefined && !written.text.equals(text))
          fail(`refusing to apply "${meta.name}": ${rel} is also shipped by "${written.example}" with different content`);
        if (written === undefined) staged.set(rel, { text, example: meta.name });
        continue;
      }
      if (!have.equals(text)) {
        const first = staged.get(rel);
        if (first !== undefined)
          fail(`refusing to apply "${meta.name}": ${rel} is also shipped by "${first.example}" with different content`);
        fail(`refusing to apply "${meta.name}": ${rel} already exists with different content (delete or merge it by hand, then re-run)`);
      }
    }
    migrations.sort((a, b) => (a.rel < b.rel ? -1 : 1));
    for (const { rel, abs } of migrations) {
      const text = await readFile(abs);
      const renamed = `db/migrations/${String(nextMigration).padStart(4, "0")}_${migrationSuffix(rel)}.sql`;
      nextMigration += 1;
      const written = staged.get(renamed);
      if (written !== undefined) {
        if (!written.text.equals(text))
          fail(`refusing to apply "${meta.name}": ${renamed} collides (also shipped by "${written.example}")`);
        continue;
      }
      let treeContent: Buffer | null = null;
      try {
        treeContent = await readFile(path.join(treeDir, renamed));
      } catch {
        // Missing: stage it below.
      }
      if (treeContent !== null && !treeContent.equals(text))
        fail(`refusing to apply "${meta.name}": ${renamed} already exists with different content (delete or merge it by hand, then re-run)`);
      if (treeContent === null) staged.set(renamed, { text, example: meta.name });
    }
  }

  // Nav next, then bindings: every fresh example reads the accumulated
  // writes, so shared hrefs insert once and shared keys compare equal.
  // Only fresh examples participate: skipped ones are already applied.
  const insertedNav: string[] = [];
  let navText: string | null = null;
  for (const meta of fresh) {
    const items = meta.nav ?? [];
    if (items.length === 0) continue;
    if (navText === null) {
      const written = staged.get(NAV_FILE);
      if (written !== undefined) {
        navText = written.text.toString("utf8");
      } else {
        try {
          navText = await readFile(path.join(treeDir, NAV_FILE), "utf8");
        } catch {
          fail(`refusing to apply nav: ${NAV_FILE} is missing (add the nav lines by hand — see the example README "Without add_example")`);
        }
      }
    }
    const edited = editNav(navText, items);
    navText = edited.updated;
    if (edited.inserted.length > 0) {
      staged.set(NAV_FILE, { text: Buffer.from(navText, "utf8"), example: meta.name });
      insertedNav.push(...edited.inserted);
    }
  }

  let configText: string | null = null;
  for (const meta of fresh) {
    const bindings = meta.bindings ?? {};
    if (Object.keys(bindings).length === 0) continue;
    if (configText === null) {
      const written = staged.get(CONFIG_FILE);
      if (written !== undefined) {
        configText = written.text.toString("utf8");
      } else {
        try {
          configText = await readFile(path.join(treeDir, CONFIG_FILE), "utf8");
        } catch {
          fail(`refusing to apply bindings: ${CONFIG_FILE} is missing (add the bindings by hand — see the example README "Without add_example")`);
        }
      }
    }
    configText = editBindings(configText, bindings, meta.name);
    staged.set(CONFIG_FILE, { text: Buffer.from(configText, "utf8"), example: meta.name });
  }

  // All validation passed: write.
  const files = [...staged.keys()].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  for (const rel of files) {
    const dest = path.join(treeDir, rel);
    const text = staged.get(rel)!.text;
    let treeContent: Buffer | null = null;
    try {
      treeContent = await readFile(dest);
    } catch {
      // Missing: write it below.
    }
    if (treeContent !== null && treeContent.equals(text)) continue;
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, text);
  }
  return { added: fresh.map((m) => m.name), skipped, files, nav: insertedNav };
}

// Minimal CLI for debugging and end-to-end runs:
//   bun scripts/apply-example.ts --tree <dir> --examples-dir <dir> --template app photos
if (import.meta.main) {
  const argv = process.argv.slice(2);
  let treeDir: string | undefined;
  let examplesDir = path.resolve(import.meta.dir, "..", "examples");
  let template: "app" | "website" | undefined;
  const names: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (arg === "--tree") treeDir = argv[++i];
    else if (arg === "--examples-dir") examplesDir = argv[++i]!;
    else if (arg === "--template") template = argv[++i] as "app" | "website";
    else if (arg.startsWith("-")) fail(`unknown flag ${arg}`);
    else names.push(arg);
  }
  if (!treeDir || !template || names.length === 0) fail(`usage: apply-example.ts --tree <dir> --template <app|website> [--examples-dir <dir>] <name...>`);
  try {
    const result = await applyExamples({ treeDir, examplesDir, names, template });
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    if (error instanceof ApplyError) {
      console.error(`apply failed: ${error.message}`);
      process.exit(1);
    }
    throw error;
  }
}
