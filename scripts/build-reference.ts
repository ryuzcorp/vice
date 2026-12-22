#!/usr/bin/env bun
/** Build `reference/` from the exact packages installed in `templates/app`.
 *
 * Reads `coatx`, `@ilha/ui-sdk` and `@ui-sdk/core` from
 * `templates/app/node_modules` (installing first when missing), resolves the
 * real option/prop/state types with the TypeScript compiler API, reuses the
 * coatx website docs (`packages/coatx/website/docs/components/*.mdx`) for
 * descriptions and pairing examples, and takes hand-written Ilha snippets
 * from `./reference-snippets.ts`.
 *
 * Usage: `bun scripts/build-reference.ts [--check]`
 * `--check` exits non-zero and names every stale file instead of writing.
 *
 * Regenerate after any coatx/ui-sdk bump with one command:
 * `bun run reference` (the root script installs the template first).
 */

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { SNIPPETS } from "./reference-snippets.ts";

const REPO = path.resolve(import.meta.dirname, "..");
const APP = path.join(REPO, "templates", "app");
const NM = path.join(APP, "node_modules");
const COATX_DIST = path.join(NM, "coatx", "dist");
const UISDK_DIST = path.join(NM, "@ilha", "ui-sdk", "dist");
const DOCS = path.join(REPO, "packages", "coatx", "website", "docs", "components");
const OUT = path.join(REPO, "reference");

const MAX_FILE_BYTES = 64 * 1024;
const MAX_INDEX_BYTES = 8 * 1024;
const MAX_PAGE_BYTES = 5 * 1024 + 128; // target; the test enforces a hard ceiling

function fail(message: string): never {
  console.error(`build-reference: ${message}`);
  process.exit(1);
}

/** Install the template deps when they are missing so generation is one command. */
function ensureInstall(): void {
  if (existsSync(path.join(UISDK_DIST, "switch.d.ts")) && existsSync(path.join(COATX_DIST, "index.d.ts"))) return;
  console.log("build-reference: installing templates/app deps (frozen lockfile)...");
  execFileSync("bun", ["install", "--frozen-lockfile", "--cwd", APP], { stdio: "inherit" });
}

function readVersion(dir: string): string {
  const pkg = JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8")) as { version: string };
  return pkg.version;
}

const HASHED = /-[0-9a-f]{8}\.d\.ts$/;

function dtsModules(dist: string): string[] {
  return readdirSync(dist)
    .filter((f) => f.endsWith(".d.ts") && !HASHED.test(f) && f !== "index.d.ts")
    .map((f) => f.replace(/\.d\.ts$/, ""))
    .sort();
}

/** Ui-sdk subpaths that are framework plumbing, not widgets an app imports. */
const UI_SKIP = new Set([
  "agent",
  "async-options",
  "calendar-context",
  "color",
  "controller-target",
  "date",
  "dialog-parts",
  "editor-context",
  "field-context",
  "form-inputs",
  "gesture",
  "history",
  "image",
  "list-text",
  "menubar-context",
  "number",
  "observe",
  "overlays",
  "popup",
  "preferences",
  "primitive",
  "segmented-input",
  "sheet-header",
  "shortcuts",
  "text-control",
  "text-match",
  "toast-parts",
  "toolbar-context",
]);

/** Root component(s) per ui-sdk module; default is the PascalCase module name. */
const UI_ROOTS: Record<string, string[]> = {
  checkbox: ["Checkbox", "CheckboxGroup"],
  field: ["Field", "FieldSet"],
  "otp-input": ["OTPInput"],
  radio: ["RadioGroup", "Radio"],
  toast: ["ToastRegion"],
  toggle: ["Toggle", "ToggleGroup"],
};

function pascalCase(module: string): string {
  return module
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
}

function rootNames(module: string): string[] {
  return UI_ROOTS[module] ?? [pascalCase(module).replace(/^Otp/, "OTP")];
}

/** Coatx module paired with each ui-sdk module (`null` = no recipe fits). */
const UI_PAIR: Record<string, string | null> = {
  accordion: "accordion",
  "alert-dialog": "dialog",
  autocomplete: "combobox",
  avatar: "avatar",
  button: "button",
  calendar: "calendar",
  carousel: "carousel",
  checkbox: "checkbox",
  collapsible: "collapsible",
  "color-picker": "popover",
  combobox: "combobox",
  command: "command",
  "date-input": "input",
  "date-picker": "input",
  dialog: "dialog",
  drawer: "drawer",
  field: "field",
  "file-input": "button",
  "hover-card": "hover-card",
  "image-cropper": null,
  input: "input",
  label: "label",
  listbox: null,
  menu: "menu",
  menubar: "menu",
  meter: "progress",
  "navigation-menu": "navigation-menu",
  "number-input": "input",
  "otp-input": "input-otp",
  pagination: "pagination",
  "password-input": "input",
  popover: "popover",
  progress: "progress",
  radio: "radio",
  rating: null,
  resizable: "resizable",
  "scroll-area": "scroll-area",
  "segmented-control": "segmented-control",
  select: "select",
  separator: "separator",
  slider: "slider",
  switch: "switch",
  tabs: "tabs",
  textarea: "textarea",
  "time-input": "input",
  timeline: null,
  toast: "toast",
  toggle: "toggle",
  "token-input": "input",
  toolbar: "button-group",
  tooltip: "tooltip",
  tree: null,
  "trigger-menu": "command",
  waterfall: null,
};

// ---------------------------------------------------------------------------
// TypeScript extraction
// ---------------------------------------------------------------------------

interface Prop {
  name: string;
  optional: boolean;
  type: string;
  doc: string;
  default?: string;
}

const SKIP_PROP = new Set(["class", "className", "style", "children", "render", "asChild", "key", "ref"]);

function isDomProp(name: string, type: string): boolean {
  return /^on[a-z]/.test(name) || type === "Attr" || SKIP_PROP.has(name);
}

function firstSentence(doc: string, max = Number.POSITIVE_INFINITY): string {
  // One line, never cropped mid-sentence: component pages show the whole
  // first sentence. Index pages pass an explicit cap instead.
  const one = doc.replace(/\s+/g, " ").trim();
  const m = one.match(/^(.*?\.)(\s|$)/);
  const cut = m ? m[1] : one;
  if (cut.length <= max || !Number.isFinite(max)) return cut;
  // Cut at a word boundary so blurbs never end mid-word.
  const words = cut.slice(0, max - 1).trimEnd().split(" ");
  words.pop();
  return `${words.join(" ")}…`;
}

/**
 * Expand a bare type-alias reference to its definition, so pages show the
 * allowed values (`"default" | "destructive"`) instead of the alias name.
 * Returns null when the type is not a plain alias or the expansion is unusable.
 */
function expandAlias(checker: ts.TypeChecker, decl: ts.Declaration): string | null {
  // Read the alias off the declared type node (`variant?: ButtonVariant`):
  // resolved types flatten the reference away, but the node keeps its name.
  const typeNode = (decl as ts.PropertySignature).type;
  if (!typeNode) return null;
  const refs: ts.TypeReferenceNode[] = [];
  const collect = (node: ts.TypeNode): void => {
    if (ts.isTypeReferenceNode(node)) refs.push(node);
    else if (ts.isUnionTypeNode(node)) node.types.forEach(collect);
  };
  collect(typeNode);
  const named = refs.filter((ref) => ts.isIdentifier(ref.typeName) && ref.typeName.text !== "undefined");
  if (named.length !== 1) return null;
  try {
    const alias = checker.getTypeFromTypeNode(named[0]!).aliasSymbol;
    if (!alias) return null;
    const aliasDecl = alias.getDeclarations()?.[0];
    if (!aliasDecl || !ts.isTypeAliasDeclaration(aliasDecl)) return null;
    // The resolved type keeps the alias name, so rebuild unions from members.
    const aliased = checker.getTypeFromTypeNode(aliasDecl.type);
    const union = aliased as unknown as ts.UnionType & { isUnion(): boolean };
    const expanded = (
      typeof union.isUnion === "function" && union.isUnion() && Array.isArray(union.types)
        ? union.types.map((member) => checker.typeToString(member)).join(" | ")
        : checker.typeToString(aliased)
    ).replace(/\s+/g, " ");
    if (expanded.length === 0 || expanded.length > 200 || expanded === alias.name) return null;
    return expanded;
  } catch {
    return null;
  }
}

/** Shorten giant instantiated generics honestly (`PopupController<…>`). */
function shortType(t: string, max = 120): string {
  const one = t.replace(/\s+/g, " ");
  if (one.length <= max) return one;
  const generic = one.indexOf("<");
  if (generic > 0 && generic < 60) return `${one.slice(0, generic)}<…>`;
  return `${one.slice(0, max - 2)} …`;
}

function defaultTag(symbol: ts.Symbol, checker: ts.TypeChecker): string | undefined {
  const tags = symbol.getJsDocTags(checker);
  const found = tags.find((tag) => tag.name === "defaultValue");
  if (!found?.text?.length) return undefined;
  return found.text.map((part) => part.text).join("");
}

interface Component {
  name: string;
  doc: string;
  props: Prop[];
}

/** Resolve the local symbol behind a re-export, else the symbol itself. */
function deAlias(symbol: ts.Symbol, checker: ts.TypeChecker): ts.Symbol {
  try {
    const aliased = checker.getAliasedSymbol(symbol);
    if (aliased !== symbol) return aliased;
  } catch {
    // Not an alias.
  }
  return symbol;
}

function extractProps(
  checker: ts.TypeChecker,
  component: ts.Symbol,
  decl: ts.Declaration,
): { doc: string; props: Prop[]; isView: boolean } {
  const type = checker.getTypeOfSymbolAtLocation(component, decl);
  const signatures = checker.getSignaturesOfType(type, ts.SignatureKind.Call);
  const doc = firstSentence(ts.displayPartsToString(component.getDocumentationComment(checker)));
  if (signatures.length === 0) return { doc, props: [], isView: false };
  const returns = checker.typeToString(checker.getReturnTypeOfSignature(signatures[0]));
  if (!returns.includes("View")) return { doc, props: [], isView: false };
  const params = signatures[0].getParameters();
  if (params.length === 0) return { doc, props: [], isView: true };
  const param = params[0]!;
  const propsType = checker.getTypeOfSymbolAtLocation(param, param.valueDeclaration!);
  const props: Prop[] = [];
  for (const prop of propsType.getProperties()) {
    if (prop.name === "debug") continue; // dev-only logging; documented once in ui-sdk/index.md
    const propDecl = prop.getDeclarations()?.[0];
    if (!propDecl) continue;
    // Framework HTML attributes (ElementProps from ilha) are not widget API:
    // keep only props declared in the ui-sdk/core sources.
    if (!propDecl.getSourceFile().fileName.includes("ui-sdk")) continue;
    let propType: ts.Type;
    try {
      propType = checker.getTypeOfSymbolAtLocation(prop, propDecl);
    } catch {
      continue;
    }
    const rawType = checker.typeToString(propType);
    if (isDomProp(prop.name, rawType)) continue;
    const optional = (propDecl as ts.PropertySignature).questionToken !== undefined;
    // A bare alias (`ButtonVariant`) hides the allowed values; show them.
    const bare = rawType.replace(/\s*\|\s*undefined\s*$/, "");
    let typeText = shortType(rawType);
    if (/^[A-Za-z_$][\w$]*$/.test(bare)) {
      const expanded = expandAlias(checker, propDecl);
      if (expanded) typeText = shortType(optional ? `${expanded} | undefined` : expanded);
    }
    props.push({
      name: prop.name,
      optional,
      type: typeText,
      doc: firstSentence(ts.displayPartsToString(prop.getDocumentationComment(checker))),
      default: defaultTag(prop, checker),
    });
  }
  return { doc, props, isView: true };
}

function extractState(checker: ts.TypeChecker, exports: ts.Symbol[], name: string): Prop[] {
  const found = exports.find((symbol) => symbol.name === `${name}State`);
  if (!found) return [];
  const target = deAlias(found, checker);
  const decl = target.getDeclarations()?.[0];
  if (!decl) return [];
  let type: ts.Type;
  try {
    type = checker.getDeclaredTypeOfSymbol(target);
  } catch {
    return [];
  }
  void decl;
  const out: Prop[] = [];
  for (const prop of type.getProperties()) {
    const propDecl = prop.getDeclarations()?.[0];
    if (!propDecl || prop.name === "__type") continue;
    let propType: string;
    try {
      propType = shortType(checker.typeToString(checker.getTypeOfSymbolAtLocation(prop, propDecl)));
    } catch {
      continue;
    }
    if (type === undefined) continue;
    out.push({
      name: prop.name,
      optional: false,
      type: propType,
      doc: firstSentence(ts.displayPartsToString(prop.getDocumentationComment(checker))),
    });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Coatx website docs (descriptions, pairing examples, recipe blurbs)
// ---------------------------------------------------------------------------

interface MdxDoc {
  title: string;
  description: string;
  example: string;
  exports: Map<string, string>;
}

/**
 * VICE styling invariant: coatx recipes read the ui-sdk part's data-*
 * attributes, so examples use static classes (`class={switchRoot()}`) with
 * identical server and client HTML. Rewrite `class={(s) => recipe(state)}`
 * callbacks to static calls, keeping any non-state arguments (variants…).
 */
function staticizeClasses(example: string): string {
  return example.replace(
    /class=\{\(\s*(\w+)\s*\)\s*=>\s*(\w+)\(\{([\s\S]*?)\}\)\s*\}/g,
    (match, param: string, name: string, args: string) => {
      const kept = splitTopLevel(args, ",")
        .map((arg) => arg.trim())
        .filter((arg) => arg.length > 0 && !new RegExp(`\\b${param}\\.`).test(arg));
      void match;
      return kept.length === 0 ? `class={${name}()}` : `class={${name}({ ${kept.join(", ")} })}`;
    },
  );
}

function splitTopLevel(text: string, separator: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of text) {
    if (char === "(" || char === "{" || char === "[") depth++;
    if (char === ")" || char === "}" || char === "]") depth--;
    if (char === separator && depth === 0) {
      parts.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  parts.push(current);
  return parts;
}

function parseMdx(source: string): MdxDoc {
  const front = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const title = front.match(/^title:\s*(.+)$/m)?.[1]?.trim() ?? "";
  const description = front.match(/^description:\s*(.+)$/m)?.[1]?.trim() ?? "";
  const example = staticizeClasses(source.match(/```tsx\n([\s\S]*?)```/)?.[1]?.trim() ?? "");
  const exports = new Map<string, string>();
  const table = source.match(/## Exports[\s\S]*?(?=\n## |\n---\n?$|$)/)?.[0] ?? "";
  for (const line of table.split("\n")) {
    const m = line.match(/^\|\s*`([^`]+)`\s*\|\s*(.+?)\s*\|$/);
    if (!m || m[1]!.includes("Export") || /^-+$/.test(m[2]!)) continue;
    // Tables write `name(options?)`; pages key recipes by bare name.
    exports.set(m[1]!.replace(/\(.*\)$/, ""), m[2]!);
  }
  return { title, description, example, exports };
}

// ---------------------------------------------------------------------------
// Markdown rendering
// ---------------------------------------------------------------------------

function propLine(prop: Prop): string {
  const name = prop.optional ? `${prop.name}?` : prop.name;
  const type = prop.type ? `: \`${prop.type}\`` : "";
  const def = prop.default ? ` (default \`${prop.default}\`)` : "";
  const doc = prop.doc ? ` — ${prop.doc}` : "";
  return `- \`${name}\`${type}${def}${doc}`;
}

// ---------------------------------------------------------------------------
// Page builders
// ---------------------------------------------------------------------------

interface Versions {
  coatx: string;
  uiSdk: string;
  core: string;
}

const COMMON_PART_RULES =
  "Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the " +
  "part's data-* attributes, so server and client HTML match. Never pass state into a recipe " +
  "on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).";

/** One-liner for the index: `name` — what it is, with the key exports. */
function indexLine(name: string, blurb: string, exports: string[]): string {
  return `- \`${name}\` — ${blurb} (${exports.map((e) => `\`${e}\``).join(", ")})`;
}

function uiSdkPage(
  module: string,
  roots: Component[],
  parts: Component[],
  states: Map<string, Prop[]>,
  versions: Versions,
  pairRecipes: string[],
): string {
  const allParts = [...roots, ...parts];
  const imports = roots.map((p) => p.name).join(", ");
  const pair = UI_PAIR[module];
  const lines: string[] = [];
  lines.push(`# ${module}`, "");
  lines.push(`> ${roots[0]?.doc ?? `${module} widget.`}`, "");
  lines.push(`**Package:** \`@ilha/ui-sdk@${versions.uiSdk}\` (behavior types from \`@ui-sdk/core@${versions.core}\`).`);
  lines.push("");
  lines.push(`**Import:** \`import { ${imports} } from "@ilha/ui-sdk/${module}";\``);
  lines.push("");
  lines.push("Import any other part you render by name from the same module.");
  lines.push("");
  if (pair) {
    lines.push(`**Pairs with:** \`coatx/${pair}\` — ${pairRecipes.map((r) => `\`${r}()\``).join(", ")}.`);
    lines.push("");
  }
  lines.push(COMMON_PART_RULES, "");
  lines.push("## Parts", "");
  for (const part of allParts) {
    const tag = roots.includes(part) ? " (root)" : "";
    lines.push(`- \`${part.name}\`${tag} — ${part.doc}`);
  }
  lines.push("");
  for (const root of roots) {
    lines.push(`## Options (\`${root.name}\`)`, "");
    if (root.props.length === 0) lines.push("_No options besides `class`/`children`._", "");
    for (const prop of root.props) lines.push(propLine(prop));
    lines.push("");
    const state = states.get(root.name) ?? [];
    if (state.length > 0) {
      lines.push(`## State (\`${root.name}State\`)`, "");
      lines.push("What `class`/`children` functions receive, and what `data-*` attributes reflect.", "");
      for (const prop of state) lines.push(propLine({ ...prop, optional: false }));
      lines.push("");
    }
  }
  const key = `ui-sdk/${module}`;
  const snippet = SNIPPETS[key];
  if (!snippet) fail(`missing snippet for ${key} (add it to scripts/reference-snippets.ts)`);
  lines.push("## Example", "", "```tsx", snippet!.trim(), "```", "");
  return `${lines.join("\n")}`;
}

interface Recipe {
  name: string;
  options: Prop[];
  blurb: string;
}

/** Defaults from the compiled recipe: `const { size = "default" } = options`. */
function coatxDefaults(jsPath: string, recipe: string): Map<string, string> {
  const source = ts.createSourceFile(jsPath, readFileSync(jsPath, "utf8"), ts.ScriptTarget.ESNext, true);
  const defaults = new Map<string, string>();
  const visit = (node: ts.Node): void => {
    if (
      ts.isVariableStatement(node) &&
      node.declarationList.declarations.some(
        (decl) =>
          ts.isIdentifier(decl.name) &&
          decl.name.text === recipe &&
          decl.initializer &&
          (ts.isArrowFunction(decl.initializer) || ts.isFunctionExpression(decl.initializer)),
      )
    ) {
      const collect = (inner: ts.Node): void => {
        if (ts.isBindingElement(inner) && ts.isIdentifier(inner.name) && inner.initializer) {
          defaults.set(inner.name.text, inner.initializer.getText());
        }
        ts.forEachChild(inner, collect);
      };
      ts.forEachChild(node, collect);
    } else {
      ts.forEachChild(node, visit);
    }
  };
  ts.forEachChild(source, visit);
  return defaults;
}

function coatxPage(
  module: string,
  recipes: Recipe[],
  versions: Versions,
  mdx: MdxDoc,
  exampleOverride?: string,
): string {
  const fns = recipes.filter((r) => !r.name.endsWith("Styles"));
  const styles = recipes.filter((r) => r.name.endsWith("Styles"));
  const lines: string[] = [];
  lines.push(`# ${module}`, "");
  lines.push(`> ${mdx.description || `Coatx recipes for ${module}.`}`, "");
  lines.push(`**Package:** \`coatx@${versions.coatx}\`. Import \`coatx/styles.css\` once in the app shell.`);
  lines.push("");
  lines.push(`**Import:** \`import { ${fns.map((r) => r.name).join(", ")} } from "coatx/${module}";\``);
  lines.push("");
  lines.push("## Recipes", "");
  for (const recipe of recipes) {
    lines.push(recipe.name.endsWith("Styles") ? `- \`${recipe.name}\` — ${recipe.blurb}` : `- \`${recipe.name}()\` — ${recipe.blurb}`);
  }
  lines.push("");
  for (const recipe of recipes.filter((r) => r.options.length > 0)) {
    lines.push(`## Options (\`${recipe.name}\`)`, "");
    for (const prop of recipe.options) lines.push(propLine(prop));
    lines.push("");
  }
  const example = exampleOverride ?? mdx.example;
  if (!example) fail(`no example for coatx/${module} (mdx has none and no override was given)`);
  lines.push("## Example", "", "```tsx", example!.trim(), "```", "");
  if (styles.length > 0) {
    lines.push("", `Also exported: ${styles.map((r) => `\`${r.name}\``).join(", ")} — compiled StyleX maps for direct composition.`);
  }
  return `${lines.join("\n")}`;
}

const COATX_INDEX_HEAD = `# coatx

> Surfaces and controls for VICE apps: shadcn-style recipes that return class
> strings. No components, no runtime — pair them with \`@ilha/ui-sdk\` parts.

**Package:** \`COATX_VERSION\`. In the app template. Import one module per file:

\`import { button } from "coatx/button";\`

Import \`"coatx/styles.css"\` once; layout tokens come from \`"coatx/tokens.stylex"\`.

## Picking recipes vs widgets

- Ilha renders components and state. \`@ilha/ui-sdk\` adds interactive
  behavior (switches, dialogs, menus, selects, tabs). coatx styles the parts
  they render — a ui-sdk part with a coatx recipe class.
- Native controls need no widget: \`<button class={button()}>\`,
  \`<input class={input()}>\` are fine.
- Never reach for React, Tailwind, or another UI kit; never hardcode colors.

## Modules

`;

const UISDK_INDEX_HEAD = `# ui-sdk

> Interactive widgets for VICE apps: headless Ilha parts with behavior from
> \`@ui-sdk/core\`. Style every part with a coatx recipe class.

**Packages:** \`@ilha/ui-sdk@UISDK_VERSION\` (behavior types from
\`@ui-sdk/core@CORE_VERSION\`). In the app template. Import one module per file:

\`import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";\`

Style every part with a static recipe class (\`class={switchRoot()}\`); recipes
follow the part's data-* attributes. Roots also take \`debug\` (dev-only state logging).

## Picking widgets vs recipes

- Ilha renders components and state. \`@ilha/ui-sdk\` adds the interactive
  behavior (switches, checkboxes, dialogs, menus, selects, tabs); coatx
  recipes style the surfaces and controls the parts render into.
- A native \`<button class={button()}>\` or \`<input class={input()}>\` is
  fine where no behavior is needed.
- Never reach for React, Tailwind, or another UI kit; never hardcode colors.

## Widgets

`;

// ---------------------------------------------------------------------------
// Generation
// ---------------------------------------------------------------------------

export interface GeneratedFile {
  path: string;
  content: string;
}

/** Static string-keyed lookups as Records. */
const UI_SKIP_TABLE: Record<string, true> = {
  agent: true,
  "async-options": true,
  "calendar-context": true,
  color: true,
  "controller-target": true,
  date: true,
  "dialog-parts": true,
  "editor-context": true,
  "field-context": true,
  "form-inputs": true,
  gesture: true,
  history: true,
  image: true,
  "list-text": true,
  "menubar-context": true,
  number: true,
  observe: true,
  overlays: true,
  popup: true,
  preferences: true,
  primitive: true,
  "segmented-input": true,
  "sheet-header": true,
  shortcuts: true,
  "text-control": true,
  "text-match": true,
  "toast-parts": true,
  "toolbar-context": true,
};

/** Blurbs for the rare roots whose .d.ts carries no doc comment. */
const BLURB_OVERRIDE: Record<string, string> = {
  toast: "A stack of dismissible notifications, announced through one live region.",
};

function loadMdxDocs(): Map<string, MdxDoc> {
  const docs = new Map<string, MdxDoc>();
  for (const file of readdirSync(DOCS).filter((f) => f.endsWith(".mdx"))) {
    docs.set(file.replace(/\.mdx$/, ""), parseMdx(readFileSync(path.join(DOCS, file), "utf8")));
  }
  return docs;
}

function moduleSymbols(
  program: ts.Program,
  checker: ts.TypeChecker,
  file: string,
): ts.Symbol[] {
  const sf = program.getSourceFile(file);
  if (!sf) fail(`missing source in program: ${file}`);
  const symbol = checker.getSymbolAtLocation(sf!);
  if (!symbol) fail(`no module symbol: ${file}`);
  return checker.getExportsOfModule(symbol!);
}

/**
 * Recipe options driven by the ui-sdk part's data-* attributes. Pass them
 * only for native elements; on ui-sdk parts they are set automatically.
 */
const STATE_MIRROR: Record<string, true> = {
  active: true,
  checked: true,
  disabled: true,
  dragging: true,
  expanded: true,
  highlighted: true,
  indeterminate: true,
  invalid: true,
  open: true,
  outside: true,
  pressed: true,
  rangeEnd: true,
  rangeMiddle: true,
  rangeStart: true,
  selected: true,
  today: true,
};

/** Options of a coatx recipe: the single parameter's props (`class` kept). */
function coatxOptions(checker: ts.TypeChecker, target: ts.Symbol, decl: ts.Declaration): Prop[] {
  const type = checker.getTypeOfSymbolAtLocation(target, decl);
  for (const signature of checker.getSignaturesOfType(type, ts.SignatureKind.Call)) {
    const params = signature.getParameters();
    if (params.length === 0) return [];
    const param = params[0]!;
    // Recipe params are optional (`options?`), which reads as a union with
    // `undefined`; resolve the real options object before listing its props.
    const propsType = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(param, param.valueDeclaration!));
    const props: Prop[] = [];
    for (const prop of propsType.getProperties()) {
      if (prop.name !== "class" && isDomProp(prop.name, "")) continue;
      const propDecl = prop.getDeclarations()?.[0];
      if (!propDecl) continue;
      let propType: ts.Type;
      try {
        propType = checker.getTypeOfSymbolAtLocation(prop, propDecl);
      } catch {
        continue;
      }
      const rawType = checker.typeToString(propType);
      if (isDomProp(prop.name, rawType)) continue;
      const question = (propDecl as ts.PropertySignature).questionToken !== undefined;
      const bare = rawType.replace(/\s*\|\s*undefined\s*$/, "");
      let typeText = shortType(rawType);
      if (/^[A-Za-z_$][\w$]*$/.test(bare)) {
        const expanded = expandAlias(checker, propDecl);
        if (expanded) typeText = shortType(question ? `${expanded} | undefined` : expanded);
      }
      const mirror = STATE_MIRROR[prop.name] === true;
      const baseDoc = firstSentence(ts.displayPartsToString(prop.getDocumentationComment(checker)));
      const mirrorNote = "Set automatically from data-* on ui-sdk parts.";
      props.push({
        name: prop.name,
        optional: question,
        type: typeText,
        doc: mirror ? (baseDoc.length > 0 ? `${baseDoc} (${mirrorNote})` : mirrorNote) : baseDoc,
      });
    }
    return props;
  }
  return [];
}

export function generateAll(): { files: GeneratedFile[]; versions: Versions } {
  ensureInstall();
  const versions: Versions = {
    coatx: readVersion(path.join(NM, "coatx")),
    uiSdk: readVersion(path.join(NM, "@ilha", "ui-sdk")),
    core: readVersion(path.join(NM, "@ui-sdk", "core")),
  };
  // `coatx/oxlint` is the lint plugin, not a component.
  const coatxModules = dtsModules(COATX_DIST).filter((m) => m !== "oxlint" && m !== "attrs" && !m.includes("."));
  const uiModules = dtsModules(UISDK_DIST).filter((m) => !UI_SKIP_TABLE[m]);
  const program = ts.createProgram(
    [
      ...coatxModules.map((m) => path.join(COATX_DIST, `${m}.d.ts`)),
      ...uiModules.map((m) => path.join(UISDK_DIST, `${m}.d.ts`)),
    ],
    {
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      strict: true,
      skipLibCheck: true,
    },
  );
  const checker = program.getTypeChecker();
  const mdxDocs = loadMdxDocs();
  const files: GeneratedFile[] = [];

  // ---- coatx first (ui-sdk pages cite its recipe names) ----
  const coatxRecipesByModule = new Map<string, string[]>();
  const coatIndexLines: string[] = [];
  for (const module of coatxModules) {
    const mdx = mdxDocs.get(module);
    if (!mdx) fail(`no website doc for coatx/${module} (docs/components/${module}.mdx)`);
    const exports = moduleSymbols(program, checker, path.join(COATX_DIST, `${module}.d.ts`));
    const jsPath = path.join(COATX_DIST, `${module}.js`);
    const recipes: Recipe[] = [];
    for (const symbol of exports) {
      const target = deAlias(symbol, checker);
      const decl = target.getDeclarations()?.[0];
      if (!decl || (!ts.isVariableDeclaration(decl) && !ts.isFunctionDeclaration(decl))) continue;
      if (!/^[a-z]/.test(symbol.name)) continue; // types and interfaces
      if (symbol.name.endsWith("Styles")) {
        recipes.push({
          name: symbol.name,
          options: [],
          blurb: mdx!.exports.get(symbol.name) ?? "Compiled StyleX style map for direct composition.",
        });
        continue;
      }
      // .d.ts carries no initializers: a recipe is a variable whose type is
      // callable and returns a class string.
      let returnsString = false;
      try {
        const type = checker.getTypeOfSymbolAtLocation(target, decl);
        returnsString = checker
          .getSignaturesOfType(type, ts.SignatureKind.Call)
          .some((signature) => checker.typeToString(checker.getReturnTypeOfSignature(signature)).includes("string"));
      } catch {
        continue;
      }
      if (!returnsString) continue;
      const options = coatxOptions(checker, target, decl);
      const defaults = coatxDefaults(jsPath, symbol.name);
      for (const option of options) {
        if (option.default === undefined && defaults.has(option.name)) {
          option.default = shortType(defaults.get(option.name)!, 60);
        }
      }
      recipes.push({
        name: symbol.name,
        options,
        blurb: mdx!.exports.get(symbol.name) ?? `${symbol.name} recipe.`,
      });
    }
    if (!recipes.some((r) => !r.name.endsWith("Styles"))) fail(`no recipes in coatx/${module}`);
    coatxRecipesByModule.set(module, recipes.filter((r) => !r.name.endsWith("Styles")).map((r) => r.name));
    const exampleOverride = SNIPPETS[`coatx/${module}`];
    const content = `${coatxPage(module, recipes, versions, mdx!, exampleOverride)}\n`;
    files.push({ path: path.join("reference", "coatx", `${module}.md`), content });
    // Index lines stay short: style maps live on the page; up to 3 recipes, then an exact "+N more".
    const fns = recipes.filter((r) => !r.name.endsWith("Styles"));
    const shown = fns.slice(0, 3).map((r) => r.name);
    const rest = fns.length - shown.length;
    const recipeExports = [...shown.map((name) => `\`${name}\``), ...(rest > 0 ? [`+${rest} more`] : [])].join(", ");
    const shortBlurb = firstSentence(mdx!.description || `Recipes for ${module}.`, 80);
    coatIndexLines.push(`- \`${module}\` — ${shortBlurb} (${recipeExports})`);
  }

  // ---- ui-sdk ----
  const uiIndexLines: string[] = [];
  for (const module of uiModules) {
    const wanted = rootNames(module);
    const exports = moduleSymbols(program, checker, path.join(UISDK_DIST, `${module}.d.ts`));
    const roots: Component[] = [];
    const parts: Component[] = [];
    for (const symbol of exports) {
      const target = deAlias(symbol, checker);
      const decl = target.getDeclarations()?.[0];
      if (!decl || (!ts.isFunctionDeclaration(decl) && !ts.isVariableDeclaration(decl))) continue;
      let extracted: { doc: string; props: Prop[]; isView: boolean };
      try {
        extracted = extractProps(checker, target, decl);
      } catch {
        continue;
      }
      if (!extracted.isView) continue;
      const component: Component = { name: symbol.name, doc: extracted.doc, props: extracted.props };
      if (wanted.includes(symbol.name)) roots.push(component);
      else parts.push(component);
    }
    if (roots.length === 0) fail(`no root component (${wanted.join("/")}) in @ilha/ui-sdk/${module}`);
    roots.sort((a, b) => wanted.indexOf(a.name) - wanted.indexOf(b.name));
    // Name inlined controller shapes after their exported type (`SwitchController`):
    // the object literal the checker prints is accurate but unreadable.
    for (const root of roots) {
      for (const prop of root.props) {
        if (prop.name === "controller" && prop.type.startsWith("{") && exports.some((s) => s.name === `${root.name}Controller`)) {
          prop.type = `${root.name}Controller`;
        }
      }
    }
    parts.sort((a, b) => (a.name < b.name ? -1 : 1));
    const states = new Map<string, Prop[]>();
    for (const root of roots) states.set(root.name, extractState(checker, exports, root.name));
    if (!(module in UI_PAIR)) fail(`missing UI_PAIR entry for ${module}`);
    const pair = UI_PAIR[module]!;
    if (pair !== null && !coatxRecipesByModule.has(pair)) fail(`UI_PAIR points at unknown coatx module: ${pair}`);
    const pairRecipes = pair === null ? [] : coatxRecipesByModule.get(pair)!;
    const blurb = roots[0]!.doc || BLURB_OVERRIDE[module] || `${module} widget.`;
    const content = `${uiSdkPage(module, roots, parts, states, versions, pairRecipes).replace(
      `> ${roots[0]!.doc || `${module} widget.`}`,
      `> ${blurb}`,
    )}\n`;
    files.push({ path: path.join("reference", "ui-sdk", `${module}.md`), content });
    uiIndexLines.push(indexLine(module, firstSentence(blurb, 90), roots.map((r) => r.name)));
  }

  // ---- indexes ----
  const coatIndex =
    `${COATX_INDEX_HEAD.replace("COATX_VERSION", versions.coatx)}${coatIndexLines.join("\n")}\n`;
  files.push({ path: path.join("reference", "coatx", "index.md"), content: coatIndex });
  const uiIndex =
    `${UISDK_INDEX_HEAD.replace("UISDK_VERSION", versions.uiSdk).replace("CORE_VERSION", versions.core)}${uiIndexLines.join("\n")}\n`;
  files.push({ path: path.join("reference", "ui-sdk", "index.md"), content: uiIndex });

  // ---- snippet coverage: every hand-written snippet must land on a page ----
  const pages = new Set(files.map((f) => f.path.replace(/^reference\//, "").replace(/\.md$/, "")));
  for (const key of Object.keys(SNIPPETS)) {
    if (!pages.has(key)) fail(`snippet ${key} matches no page (stale key in scripts/reference-snippets.ts)`);
  }
  return { files, versions };
}

/** Write generated files under `dir` (default: the repo). Exported for tests. */
export function writeFiles(files: GeneratedFile[], dir: string = REPO): void {
  for (const file of files) {
    const full = path.join(dir, file.path);
    mkdirSync(path.dirname(full), { recursive: true });
    writeFileSync(full, file.content);
  }
}

/** Files whose disk content differs from generated (missing counts as stale). */
export function findStale(files: GeneratedFile[], dir: string = REPO): string[] {
  const stale: string[] = [];
  for (const file of files) {
    const full = path.join(dir, file.path);
    if (!existsSync(full) || readFileSync(full, "utf8") !== file.content) stale.push(file.path);
  }
  return stale;
}

function main(): void {
  const check = process.argv.includes("--check");
  const { files } = generateAll();
  if (!check) {
    writeFiles(files);
    console.log(`build-reference: wrote ${files.length} files to reference/`);
    return;
  }
  const stale = findStale(files);
  if (stale.length > 0) {
    console.error(`build-reference: reference/ is stale — run \`bun run reference\` to regenerate:\n${stale.map((f) => `  - ${f}`).join("\n")}`);
    process.exit(1);
  }
  console.log(`build-reference: reference/ is up to date (${files.length} files)`);
}

if (import.meta.main) main();
