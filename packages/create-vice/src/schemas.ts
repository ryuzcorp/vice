import { CliError } from "./util.ts";

export const TEMPLATES = ["app", "website", "game"] as const;
export type Template = (typeof TEMPLATES)[number];
export type PackageManager = "bun" | "npm" | "pnpm";

export function isTemplate(value: unknown): value is Template {
  return typeof value === "string" && (TEMPLATES as readonly string[]).includes(value);
}

/** Only app and website ship composable examples; game is a self-contained starter. */
export function templateHasExamples(template: Template): template is Exclude<Template, "game"> {
  return template !== "game";
}

export function assertTemplateExamples(template: Template, examples: readonly string[]): void {
  if (!templateHasExamples(template) && examples.length > 0)
    throw new CliError(`the ${template} template has no examples`);
}

export interface CreateOptions {
  dir: string;
  template: Template;
  examples: string[];
  pm: PackageManager;
  install: boolean;
  git: boolean;
}

export interface AddOptions {
  dir: string;
  examples: string[];
  template?: Template;
}

export const CREATE_SCHEMA = {
  $schema: "http://json-schema.org/draft-07/schema#",
  title: "vice create payload",
  description:
    "Scaffold a VICE project from a template, then apply examples. Stack: Ilha for components and state, @ilha/ui-sdk for interactive widgets, coatx recipes for surfaces and controls, StyleX for layout only.",
  type: "object",
  required: ["dir"],
  additionalProperties: false,
  properties: {
    dir: { type: "string", minLength: 1, description: "Target directory for the new project." },
    template: {
      type: "string",
      enum: [...TEMPLATES],
      default: "app",
      description: "Project template: app, website, or game.",
    },
    examples: {
      type: "array",
      items: { type: "string" },
      default: [],
      description:
        "Examples to apply after scaffolding; requires resolve depth-first. Not available for the game template.",
    },
    pm: { type: "string", enum: ["bun", "npm", "pnpm"], default: "bun" },
    install: { type: "boolean", default: true, description: "Run the package manager install." },
    git: { type: "boolean", default: true, description: "git init plus an initial commit." },
  },
} as const;

export const ADD_SCHEMA = {
  $schema: "http://json-schema.org/draft-07/schema#",
  title: "vice add payload",
  description:
    "Apply examples to an existing VICE project (its package.json must list ilha, @ilha/ui-sdk and coatx).",
  type: "object",
  required: ["examples"],
  additionalProperties: false,
  properties: {
    dir: { type: "string", minLength: 1, default: ".", description: "Existing project directory." },
    examples: {
      type: "array",
      items: { type: "string" },
      minItems: 1,
      description: "Examples to apply; requires resolve depth-first.",
    },
    template: {
      type: "string",
      enum: [...TEMPLATES],
      description:
        "Override template detection (vice.json, astro.config.mjs, pages/_nav.ts, ritmo dependencies). Game has no examples.",
    },
  },
} as const;

/** The package's one shared object guard; payload validators consume its named output types. */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function unknownKeys(record: Record<string, unknown>, allowed: readonly string[]): string[] {
  return Object.keys(record).filter((key) => !allowed.includes(key));
}

function checkEnum(
  value: unknown,
  allowed: readonly string[],
  field: string,
  payload: string,
): void {
  if (typeof value !== "string" || !allowed.includes(value)) {
    throw new CliError(
      `invalid ${payload} payload: "${field}" must be one of ${allowed.join("|")}`,
    );
  }
}

export function parseCreatePayload(payload: unknown): CreateOptions {
  if (!isRecord(payload))
    throw new CliError('invalid create payload: must be a JSON object with a "dir" string');
  const extra = unknownKeys(payload, ["dir", "template", "examples", "pm", "install", "git"]);
  if (extra.length > 0)
    throw new CliError(`invalid create payload: unknown field(s) ${extra.join(", ")}`);
  if (typeof payload["dir"] !== "string" || payload["dir"].length === 0)
    throw new CliError('invalid create payload: "dir" must be a non-empty string');
  const template = payload["template"] ?? "app";
  checkEnum(template, TEMPLATES, "template", "create");
  const examples = payload["examples"] ?? [];
  if (!Array.isArray(examples) || !examples.every((e) => typeof e === "string"))
    throw new CliError('invalid create payload: "examples" must be an array of strings');
  assertTemplateExamples(template as Template, examples);
  const pm = payload["pm"] ?? "bun";
  checkEnum(pm, ["bun", "npm", "pnpm"], "pm", "create");
  for (const flag of ["install", "git"] as const) {
    if (payload[flag] !== undefined && typeof payload[flag] !== "boolean")
      throw new CliError(`invalid create payload: "${flag}" must be a boolean`);
  }
  return {
    dir: payload["dir"],
    template: template as Template,
    examples,
    pm: pm as PackageManager,
    install: (payload["install"] as boolean | undefined) ?? true,
    git: (payload["git"] as boolean | undefined) ?? true,
  };
}

export function parseAddPayload(payload: unknown): AddOptions {
  if (!isRecord(payload))
    throw new CliError('invalid add payload: must be a JSON object with an "examples" array');
  const extra = unknownKeys(payload, ["dir", "examples", "template"]);
  if (extra.length > 0)
    throw new CliError(`invalid add payload: unknown field(s) ${extra.join(", ")}`);
  const examples = payload["examples"];
  if (
    !Array.isArray(examples) ||
    examples.length === 0 ||
    !examples.every((e) => typeof e === "string")
  )
    throw new CliError('invalid add payload: "examples" must be a non-empty array of strings');
  const dir = payload["dir"] ?? ".";
  if (typeof dir !== "string" || dir.length === 0)
    throw new CliError('invalid add payload: "dir" must be a non-empty string');
  let template: Template | undefined;
  if (payload["template"] !== undefined) {
    checkEnum(payload["template"], TEMPLATES, "template", "add");
    template = payload["template"] as Template;
  }
  return { dir, examples, template };
}
