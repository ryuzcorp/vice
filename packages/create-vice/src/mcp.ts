import { createInterface } from "node:readline";
import { ApplyError } from "../../../scripts/apply-example.ts";
import { listData } from "./list.ts";
import { VICE_JSON_SCHEMA_URL, runAdd, runCreate } from "./ops.ts";
import { packageJsonPath } from "./paths.ts";
import {
  ADD_SCHEMA,
  CREATE_SCHEMA,
  isRecord,
  parseAddPayload,
  parseCreatePayload,
} from "./schemas.ts";
import { CliError, readJsonFile } from "./util.ts";

interface McpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

const TOOLS: McpTool[] = [
  {
    name: "list",
    description:
      "List VICE templates and composable examples with title, summary, template, and requires.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "create",
    description:
      "Scaffold a new VICE project (app, website, or game): copy the template, set names from dir, apply examples (game has none), install, git init. Stack: Ilha for components and state, @ilha/ui-sdk for interactive widgets, coatx recipes for surfaces and controls, StyleX for layout only.",
    inputSchema: CREATE_SCHEMA as unknown as Record<string, unknown>,
  },
  {
    name: "add",
    description:
      "Apply examples to an existing VICE project (template auto-detected from vice.json).",
    inputSchema: ADD_SCHEMA as unknown as Record<string, unknown>,
  },
  {
    name: "schema",
    description: "Print the JSON Schemas for the create and add payloads.",
    inputSchema: {
      type: "object",
      properties: { name: { type: "string", enum: ["create", "add", "all"], default: "all" } },
      additionalProperties: false,
    },
  },
];

interface McpRequest {
  jsonrpc?: unknown;
  id?: unknown;
  method?: unknown;
  params?: unknown;
}

async function serverVersion(): Promise<string> {
  try {
    const pkg = await readJsonFile<{ version?: unknown }>(packageJsonPath());
    if (typeof pkg.version === "string" && pkg.version.length > 0) return pkg.version;
  } catch {
    // Bundled without package.json metadata: still serve.
  }
  return "0.0.0-dev";
}

async function callTool(name: unknown, args: unknown): Promise<Record<string, unknown>> {
  if (name === "list") {
    const data = await listData();
    return { content: [{ type: "text", text: JSON.stringify({ ok: true, ...data }) }] };
  }
  if (name === "schema") {
    const which = isRecord(args) && typeof args["name"] === "string" ? args["name"] : "all";
    const schema =
      which === "create"
        ? CREATE_SCHEMA
        : which === "add"
          ? ADD_SCHEMA
          : { create: CREATE_SCHEMA, add: ADD_SCHEMA };
    return { content: [{ type: "text", text: JSON.stringify(schema) }] };
  }
  if (name === "create") {
    const result = await runCreate(parseCreatePayload(args), { quiet: true });
    return { content: [{ type: "text", text: JSON.stringify({ ok: true, ...result }) }] };
  }
  if (name === "add") {
    const result = await runAdd(parseAddPayload(args), { quiet: true });
    return { content: [{ type: "text", text: JSON.stringify({ ok: true, ...result }) }] };
  }
  throw new CliError(`unknown tool "${String(name)}"; tools are list, create, add, schema`);
}

export async function handleMcpRequest(
  request: McpRequest,
): Promise<Record<string, unknown> | null> {
  const { jsonrpc, id, method, params } = request;
  const hasId = id !== undefined;
  if (jsonrpc !== "2.0" || typeof method !== "string") {
    if (!hasId) return null;
    return {
      jsonrpc: "2.0",
      id: id ?? null,
      error: { code: -32600, message: "invalid JSON-RPC request" },
    };
  }
  if (method.startsWith("notifications/")) return null;
  const respond = (payload: Record<string, unknown>): Record<string, unknown> | null =>
    hasId ? { jsonrpc: "2.0", id, ...payload } : null;
  try {
    if (method === "initialize") {
      return respond({
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "vice", version: await serverVersion() },
        },
      });
    }
    if (method === "ping") return respond({ result: {} });
    if (method === "tools/list") return respond({ result: { tools: TOOLS } });
    if (method === "tools/call") {
      if (!isRecord(params)) throw new CliError("tools/call params must be an object");
      try {
        return respond({ result: await callTool(params["name"], params["arguments"] ?? {}) });
      } catch (error) {
        if (error instanceof CliError || error instanceof ApplyError || error instanceof Error) {
          return respond({
            result: { content: [{ type: "text", text: error.message }], isError: true },
          });
        }
        throw error;
      }
    }
    return respond({ error: { code: -32601, message: `method not found: ${method}` } });
  } catch (error) {
    if (error instanceof CliError || error instanceof ApplyError || error instanceof Error) {
      return respond({ error: { code: -32000, message: error.message } });
    }
    throw error;
  }
}

export async function runMcpServer(): Promise<void> {
  const rl = createInterface({ input: process.stdin, terminal: false });
  for await (const line of rl) {
    if (line.trim().length === 0) continue;
    let request: McpRequest;
    try {
      request = JSON.parse(line) as McpRequest;
    } catch {
      process.stdout.write(
        `${JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "parse error" } })}\n`,
      );
      continue;
    }
    try {
      const response = await handleMcpRequest(request);
      if (response !== null) process.stdout.write(`${JSON.stringify(response)}\n`);
    } catch (error) {
      process.stderr.write(
        `mcp error: ${error instanceof Error ? error.message : String(error)}\n`,
      );
      process.exit(1);
    }
  }
}

export { VICE_JSON_SCHEMA_URL };
