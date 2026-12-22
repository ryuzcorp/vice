import * as clack from "@clack/prompts";
import { realpathSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { listData } from "./list.ts";
import { runAdd, runCreate } from "./ops.ts";
import { packageJsonPath } from "./paths.ts";
import {
  ADD_SCHEMA,
  CREATE_SCHEMA,
  isTemplate,
  parseAddPayload,
  parseCreatePayload,
  type PackageManager,
  type Template,
} from "./schemas.ts";
import { CliError, info, printJson, readJsonFile, usageError } from "./util.ts";
import { runMcpServer } from "./mcp.ts";

const SUBCOMMANDS = [
  "add",
  "list",
  "create-json",
  "add-json",
  "schema",
  "mcp",
  "help",
  "version",
] as const;
type Subcommand = (typeof SUBCOMMANDS)[number];

export const HELP = `vice — the VICE stack scaffolder and project assistant.

Stack: Ilha for components and state, @ilha/ui-sdk for interactive
widgets, coatx recipes for surfaces and controls, StyleX for layout only.

Usage:
  create-vice [dir] [--template app|website|game] [--examples a,b] [--pm bun|npm|pnpm]
              [--no-install] [--no-git] [--yes] [--json]
  vice add <example...> [--dir .] [--json] [--template app|website|game]
  vice list [--json]
  vice create-json --json '<payload>'
  vice add-json --json '<payload>'
  vice schema [--name create|add|all]
  vice mcp

Commands:
  create (default)  Copy the template, set package/brand names from the
                    directory, apply examples, install, git init. Prompts
                    for missing flags on a TTY; --yes takes the defaults
                    (app template, no examples, install, git).
                    Uses the invoking npm, Bun or pnpm unless --pm is set.
                    With no detected manager, prompts or defaults to Bun.
                    The game template ships without examples.
  add               Apply examples to an existing project. The template
                    comes from vice.json (astro.config.mjs, pages/_nav.ts,
                    and ritmo dependencies are fallbacks).
  list              Templates and examples with title, summary, template,
                    and requires.
  create-json       Non-interactive create for agents: JSON in, JSON out.
  add-json          Non-interactive add for agents: JSON in, JSON out.
  schema            Print the JSON Schemas for the create/add payloads.
  mcp               Stdio MCP server with tools list, create, add, schema.

Examples:
  create-vice my-shop --template app --examples passkeys,photos
  create-vice my-game --template game
  vice add newsletter --dir ./site
  vice create-json --json '{"dir":"./x","template":"website","examples":["blog"]}'
  vice schema --name create
`;

interface FlagParse {
  flags: Map<string, string | boolean>;
  positionals: string[];
}

function parseFlags(tokens: string[], takesValue: Record<string, true>): FlagParse {
  const flags = new Map<string, string | boolean>();
  const positionals: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]!;
    if (token === "--") {
      positionals.push(...tokens.slice(i + 1));
      break;
    }
    if (token.startsWith("--")) {
      const eq = token.indexOf("=");
      const name = token.slice(2, eq === -1 ? undefined : eq);
      if (eq !== -1) {
        flags.set(name, token.slice(eq + 1));
      } else if (takesValue[name]) {
        const next = tokens[++i];
        if (next === undefined || next.startsWith("--"))
          throw usageError(`--${name} needs a value`);
        flags.set(name, next);
      } else {
        flags.set(name, true);
      }
    } else if (token === "-h" || token === "-V") {
      flags.set(token.slice(1), true);
    } else if (token.startsWith("-") && token.length > 1) {
      throw usageError(`unknown flag ${token}`);
    } else {
      positionals.push(token);
    }
  }
  return { flags, positionals };
}

function flagString(flags: Map<string, string | boolean>, name: string): string | undefined {
  const value = flags.get(name);
  if (value === undefined || value === true) return undefined;
  return value;
}

function knownFlag(flags: Map<string, string | boolean>, allowed: readonly string[]): void {
  for (const name of flags.keys()) {
    if (name !== "h" && name !== "help" && !allowed.includes(name))
      throw usageError(`unknown flag --${name}`);
  }
}

function parseTemplate(value: string | undefined, flag: string): Template | undefined {
  if (value === undefined) return undefined;
  if (!isTemplate(value)) throw usageError(`--${flag} must be app, website, or game`);
  return value;
}

function parseExamples(value: string | undefined): string[] | undefined {
  if (value === undefined) return undefined;
  const names = value
    .split(",")
    .map((n) => n.trim())
    .filter((n) => n.length > 0);
  return names;
}

export interface CreatePlan {
  command: "create";
  dir?: string;
  template?: Template;
  examples?: string[];
  pm?: PackageManager;
  install?: boolean;
  git?: boolean;
  yes: boolean;
  json: boolean;
}

export type Plan =
  | CreatePlan
  | { command: "add"; examples: string[]; dir: string; template?: Template; json: boolean }
  | { command: "list"; json: boolean }
  | { command: "create-json"; payload: string }
  | { command: "add-json"; payload: string }
  | { command: "schema"; name: string }
  | { command: "mcp" }
  | { command: "help" }
  | { command: "version" };

export function parseArgs(argv: string[]): Plan {
  const [first, ...rest] = argv;
  const sub =
    first && !first.startsWith("-") && (SUBCOMMANDS as readonly string[]).includes(first)
      ? (first as Subcommand)
      : null;
  const tokens = sub ? rest : argv;

  if (sub === "help") return { command: "help" };
  if (sub === "version") return { command: "version" };
  if (sub === "mcp") {
    if (tokens.length > 0) throw usageError("vice mcp takes no arguments");
    return { command: "mcp" };
  }
  if (sub === "list") {
    const { flags, positionals } = parseFlags(tokens, {});
    knownFlag(flags, ["json"]);
    if (positionals.length > 0) throw usageError("vice list takes no arguments");
    return { command: "list", json: flags.has("json") };
  }
  if (sub === "schema") {
    const { flags, positionals } = parseFlags(tokens, { name: true });
    knownFlag(flags, ["name"]);
    if (positionals.length > 0) throw usageError("vice schema takes no arguments");
    const name = flagString(flags, "name") ?? "all";
    if (name !== "create" && name !== "add" && name !== "all")
      throw usageError("--name must be create|add|all");
    return { command: "schema", name };
  }
  if (sub === "create-json" || sub === "add-json") {
    const { flags, positionals } = parseFlags(tokens, { json: true });
    knownFlag(flags, ["json"]);
    if (positionals.length > 0) throw usageError(`vice ${sub} takes no positional arguments`);
    const payload = flagString(flags, "json");
    if (payload === undefined) throw usageError(`vice ${sub} needs --json '<payload>'`);
    return { command: sub, payload };
  }
  if (sub === "add") {
    const { flags, positionals } = parseFlags(tokens, { dir: true, template: true });
    knownFlag(flags, ["dir", "json", "template"]);
    if (positionals.length === 0) throw usageError("vice add needs at least one example name");
    return {
      command: "add",
      examples: positionals,
      dir: flagString(flags, "dir") ?? ".",
      template: parseTemplate(flagString(flags, "template"), "template"),
      json: flags.has("json"),
    };
  }

  const { flags, positionals } = parseFlags(tokens, { template: true, examples: true, pm: true });
  knownFlag(flags, ["template", "examples", "pm", "no-install", "no-git", "yes", "json"]);
  if (positionals.length > 1) throw usageError("create-vice takes at most one directory");
  const pm = flagString(flags, "pm") ?? invokingPackageManager();
  if (pm !== undefined && pm !== "bun" && pm !== "npm" && pm !== "pnpm")
    throw usageError("--pm must be bun|npm|pnpm");
  return {
    command: "create",
    dir: positionals[0],
    template: parseTemplate(flagString(flags, "template"), "template"),
    examples: parseExamples(flagString(flags, "examples")),
    pm: pm as PackageManager | undefined,
    install: flags.has("no-install") ? false : undefined,
    git: flags.has("no-git") ? false : undefined,
    yes: flags.has("yes"),
    json: flags.has("json"),
  };
}

function invokingPackageManager(): PackageManager | undefined {
  const agent = process.env.npm_config_user_agent?.split("/", 1)[0];
  if (agent === "npm" || agent === "bun" || agent === "pnpm") return agent;
  if (agent) return undefined;

  const executable = path.basename(process.env.npm_execpath ?? "");
  if (/^npm(?:-cli\.js|\.cmd)?$/.test(executable)) return "npm";
  if (/^pnpm(?:\.cjs|-native|\.exe|\.cmd)?$/.test(executable)) return "pnpm";
  if (/^bun(?:\.exe)?$/.test(executable)) return "bun";
  return undefined;
}

async function promptCreate(
  plan: CreatePlan,
): Promise<Required<Omit<CreatePlan, "command" | "yes" | "json">>> {
  clack.intro("create-vice");
  const dir =
    plan.dir ?? (await clack.text({ message: "Project directory", initialValue: "vice-app" }));
  if (clack.isCancel(dir)) throw new CliError("cancelled");
  const template =
    plan.template ??
    (await clack.select({
      message: "Template",
      options: [
        { value: "app", label: "App", hint: "interactive Ilha + Void app" },
        { value: "website", label: "Website", hint: "Astro content site" },
        { value: "game", label: "Game", hint: "static Canvas 2D game with a 60 Hz simulation" },
      ],
    }));
  if (clack.isCancel(template)) throw new CliError("cancelled");
  const metas = await listData().catch(() => null);
  const candidates = (metas?.examples ?? []).filter((e) => e.template === template);
  const examples =
    plan.examples ??
    (candidates.length === 0
      ? []
      : ((await clack.multiselect({
          message: "Examples to apply",
          required: false,
          options: candidates.map((e) => ({ value: e.name, label: e.title, hint: e.summary })),
        })) as string[] | symbol));
  if (clack.isCancel(examples)) throw new CliError("cancelled");
  const pm =
    plan.pm ??
    (await clack.select({
      message: "Package manager",
      options: [
        { value: "bun", label: "bun" },
        { value: "npm", label: "npm" },
        { value: "pnpm", label: "pnpm" },
      ],
    }));
  if (clack.isCancel(pm)) throw new CliError("cancelled");
  const install =
    plan.install ?? (await clack.confirm({ message: "Install dependencies?", initialValue: true }));
  if (clack.isCancel(install)) throw new CliError("cancelled");
  const git = plan.git ?? (await clack.confirm({ message: "Initialize git?", initialValue: true }));
  if (clack.isCancel(git)) throw new CliError("cancelled");
  clack.outro("scaffolding");
  return {
    dir: String(dir),
    template: template as Template,
    examples: (examples as string[]) ?? [],
    pm: pm as PackageManager,
    install: Boolean(install),
    git: Boolean(git),
  };
}

function nextSteps(dir: string, pm: string): string {
  const run = pm === "npm" ? "npm run" : pm === "pnpm" ? "pnpm" : "bun run";
  return `Next: cd ${dir} && ${run} dev`;
}

export async function runPlan(plan: Plan): Promise<void> {
  switch (plan.command) {
    case "help":
      process.stdout.write(HELP);
      return;
    case "version": {
      const pkg = await readJsonFile<{ version?: unknown }>(packageJsonPath());
      process.stdout.write(`${typeof pkg.version === "string" ? pkg.version : "0.0.0-dev"}\n`);
      return;
    }
    case "list": {
      const data = await listData();
      if (plan.json) {
        printJson({ ok: true, ...data });
        return;
      }
      info("Templates:");
      for (const t of data.templates) info(`  ${t.name} — ${t.title}: ${t.summary}`);
      info("Examples:");
      for (const e of data.examples) {
        const req = e.requires.length > 0 ? ` (requires ${e.requires.join(", ")})` : "";
        info(`  ${e.name} [${e.template}]${req} — ${e.title}: ${e.summary}`);
      }
      return;
    }
    case "create": {
      const interactive = !plan.yes && process.stdin.isTTY && process.stdout.isTTY;
      if (!plan.yes && !interactive && plan.dir === undefined)
        throw usageError("no target directory: pass [dir] or re-run with --yes");
      const full = interactive
        ? await promptCreate(plan)
        : {
            dir: plan.dir ?? "vice-app",
            template: plan.template ?? "app",
            examples: plan.examples ?? [],
            pm: plan.pm ?? "bun",
            install: plan.install ?? true,
            git: plan.git ?? true,
          };
      const result = await runCreate(full, { quiet: plan.json });
      if (plan.json) {
        printJson({ ok: true, ...result });
        return;
      }
      info(`created ${result.template} project in ${result.dir}`);
      if (result.examples.length > 0)
        info(`examples: ${result.examples.join(", ")} (${result.files.length} files)`);
      if (result.installed) info("dependencies installed");
      if (result.git) info("git initialized");
      info(nextSteps(result.dir, full.pm));
      return;
    }
    case "add": {
      const result = await runAdd(
        { dir: plan.dir, examples: plan.examples, template: plan.template },
        { quiet: plan.json },
      );
      if (plan.json) {
        printJson({ ok: true, ...result });
        return;
      }
      info(
        `applied to ${result.dir} (${result.template}): ${[...result.added, ...result.skipped].join(", ")}`,
      );
      return;
    }
    case "create-json": {
      const options = parseCreatePayload(JSON.parse(plan.payload));
      const result = await runCreate(options, { quiet: true });
      printJson({ ok: true, ...result });
      return;
    }
    case "add-json": {
      const options = parseAddPayload(JSON.parse(plan.payload));
      const result = await runAdd(options, { quiet: true });
      printJson({ ok: true, ...result });
      return;
    }
    case "schema": {
      if (plan.name === "create") printJson(CREATE_SCHEMA);
      else if (plan.name === "add") printJson(ADD_SCHEMA);
      else printJson({ create: CREATE_SCHEMA, add: ADD_SCHEMA });
      return;
    }
    case "mcp":
      await runMcpServer();
      return;
  }
}

async function main(argv: string[]): Promise<void> {
  if (argv.includes("-h") || argv.includes("--help")) {
    const [first] = argv;
    if (
      first &&
      !first.startsWith("-") &&
      (SUBCOMMANDS as readonly string[]).includes(first) &&
      first !== "help"
    ) {
      process.stdout.write(`vice ${first} — see the full help:\n\n${HELP}`);
    } else {
      process.stdout.write(HELP);
    }
    return;
  }
  if (argv.includes("-V") || argv.includes("--version")) {
    await runPlan({ command: "version" });
    return;
  }
  if (argv.length === 0) {
    process.stdout.write(HELP);
    return;
  }
  const plan = parseArgs(argv);
  await runPlan(plan);
}

// Package managers run bins through symlinks (node_modules/.bin/create-vice),
// so compare real paths, not the invoked path.
const invoked = process.argv[1] ? realpathSync(path.resolve(process.argv[1])) : "";
const here = realpathSync(fileURLToPath(import.meta.url));
if (invoked === here) {
  try {
    await main(process.argv.slice(2));
  } catch (error) {
    if (error instanceof CliError) {
      if (process.argv.includes("--json")) printJson({ ok: false, error: error.message });
      else process.stderr.write(`${error.message}\n`);
      process.exit(error.exitCode);
    }
    throw error;
  }
}
