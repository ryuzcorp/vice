import { describe, expect, test } from "vite-plus/test";
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { applyExamples } from "../../../scripts/apply-example.ts";
import { parseArgs } from "../src/cli.ts";
import { listData } from "../src/list.ts";
import { handleMcpRequest } from "../src/mcp.ts";
import { VICE_JSON_SCHEMA_URL, detectTemplate, runAdd, runCreate } from "../src/ops.ts";
import { examplesDir, templateDir } from "../src/paths.ts";
import {
  ADD_SCHEMA,
  CREATE_SCHEMA,
  TEMPLATES,
  isRecord,
  parseAddPayload,
  parseCreatePayload,
} from "../src/schemas.ts";
import { CliError, fileExists, restoreGitignores, sanitizePackageName } from "../src/util.ts";

const PKG = path.resolve(import.meta.dirname, "..");

async function tempDir(prefix: string): Promise<string> {
  return mkdtemp(path.join(tmpdir(), prefix));
}

async function readJson(dir: string, name: string): Promise<Record<string, unknown>> {
  return JSON.parse(await readFile(path.join(dir, name), "utf8")) as Record<string, unknown>;
}

/** First text payload of an MCP tools/call response, narrowed not cast. */
function textContent(response: unknown): string {
  if (!isRecord(response) || !isRecord(response["result"])) throw new Error("bad MCP envelope");
  const content = response["result"]["content"];
  if (!Array.isArray(content)) throw new Error("bad MCP content");
  const first = content[0];
  if (!isRecord(first) || typeof first["text"] !== "string") throw new Error("bad MCP text");
  return first["text"];
}

describe("parseArgs", () => {
  test("bare create-vice takes the directory", () => {
    expect(parseArgs(["my-shop"])).toMatchObject({ command: "create", dir: "my-shop", yes: false });
  });

  test("create flags parse", () => {
    const plan = parseArgs([
      "my-shop",
      "--template",
      "website",
      "--examples",
      "blog,newsletter",
      "--pm",
      "npm",
      "--no-install",
      "--no-git",
      "--yes",
      "--json",
    ]);
    expect(plan).toMatchObject({
      command: "create",
      dir: "my-shop",
      template: "website",
      examples: ["blog", "newsletter"],
      pm: "npm",
      install: false,
      git: false,
      yes: true,
      json: true,
    });
  });

  test("create --examples a,b tolerates spaces", () => {
    expect(parseArgs(["x", "--examples", "a, b "])).toMatchObject({ examples: ["a", "b"] });
  });

  test("create accepts the game template", () => {
    expect(parseArgs(["my-game", "--template", "game", "--yes"])).toMatchObject({
      command: "create",
      template: "game",
      yes: true,
    });
  });

  test("create rejects a bad template and pm", () => {
    expect(() => parseArgs(["x", "--template", "blog"])).toThrow(CliError);
    expect(() => parseArgs(["x", "--pm", "yarn"])).toThrow(CliError);
  });

  test("usage errors exit 2", () => {
    try {
      parseArgs(["x", "--frobnicate"]);
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(CliError);
      if (error instanceof CliError) expect(error.exitCode).toBe(2);
    }
  });
  test("add parses examples and dir", () => {
    expect(parseArgs(["add", "photos", "--dir", "./x"])).toMatchObject({
      command: "add",
      examples: ["photos"],
      dir: "./x",
    });
  });

  test("add needs an example", () => {
    expect(() => parseArgs(["add"])).toThrow(CliError);
  });

  test("list, schema, json modes parse", () => {
    expect(parseArgs(["list", "--json"])).toMatchObject({ command: "list", json: true });
    expect(parseArgs(["schema"])).toMatchObject({ command: "schema", name: "all" });
    expect(parseArgs(["schema", "--name", "create"])).toMatchObject({
      command: "schema",
      name: "create",
    });
    expect(() => parseArgs(["schema", "--name", "bogus"])).toThrow(CliError);
    const create = parseArgs(["create-json", "--json", '{"dir":"x"}']);
    expect(create).toMatchObject({ command: "create-json", payload: '{"dir":"x"}' });
    expect(() => parseArgs(["add-json"])).toThrow(CliError);
    expect(parseArgs(["mcp"])).toMatchObject({ command: "mcp" });
  });
});

describe("payload schemas", () => {
  test("create schema requires dir", () => {
    expect(CREATE_SCHEMA.required).toContain("dir");
    expect(ADD_SCHEMA.required).toContain("examples");
  });

  test("create payload defaults", () => {
    expect(parseCreatePayload({ dir: "x" })).toMatchObject({
      dir: "x",
      template: "app",
      examples: [],
      pm: "bun",
      install: true,
      git: true,
    });
  });

  test("create payload accepts game without examples", () => {
    expect(parseCreatePayload({ dir: "x", template: "game" })).toMatchObject({
      dir: "x",
      template: "game",
      examples: [],
    });
    expect(CREATE_SCHEMA.properties.template.enum).toContain("game");
    expect(ADD_SCHEMA.properties.template.enum).toContain("game");
  });

  test("create payload rejects examples for game", () => {
    expect(() => parseCreatePayload({ dir: "x", template: "game", examples: ["photos"] })).toThrow(
      /no examples/,
    );
  });

  test("create payload rejects bad shapes", () => {
    expect(() => parseCreatePayload({})).toThrow(CliError);
    expect(() => parseCreatePayload({ dir: "x", template: "blog" })).toThrow(CliError);
    expect(() => parseCreatePayload({ dir: "x", bogus: 1 })).toThrow(CliError);
    expect(() => parseCreatePayload({ dir: "x", install: "yes" })).toThrow(CliError);
  });

  test("add payload validates", () => {
    expect(parseAddPayload({ examples: ["photos"] })).toMatchObject({
      dir: ".",
      examples: ["photos"],
    });
    expect(() => parseAddPayload({ examples: [] })).toThrow(CliError);
    expect(() => parseAddPayload({ dir: "x" })).toThrow(CliError);
  });

  test("sanitizePackageName", () => {
    expect(sanitizePackageName("/tmp/My_Cool App!")).toBe("my-cool-app");
    expect(sanitizePackageName("/x/")).not.toBe("");
  });

  test("restoreGitignores renames every _gitignore", async () => {
    const dir = await tempDir("vice-gitignore-");
    await mkdir(path.join(dir, "nested"), { recursive: true });
    await writeFile(path.join(dir, "_gitignore"), "node_modules\n");
    await writeFile(path.join(dir, "nested", "_gitignore"), "dist\n");
    await restoreGitignores(dir);
    expect(await fileExists(path.join(dir, ".gitignore"))).toBe(true);
    expect(await fileExists(path.join(dir, "_gitignore"))).toBe(false);
    expect(await fileExists(path.join(dir, "nested", ".gitignore"))).toBe(true);
    expect(await fileExists(path.join(dir, "nested", "_gitignore"))).toBe(false);
  });
});

describe("create and add", () => {
  test("create app personalizes names and writes vice.json", async () => {
    const parent = await tempDir("vice-create-");
    const dir = path.join(parent, "my-shop");
    const result = await runCreate(
      { dir, template: "app", examples: [], pm: "bun", install: false, git: false },
      { quiet: true },
    );
    expect(result.template).toBe("app");
    expect(result.examples).toEqual([]);
    const pkg = await readJson(dir, "package.json");
    expect(pkg["name"]).toBe("my-shop");
    const brand = await readJson(dir, "brand.json");
    expect(brand["name"]).toBe("my-shop");
    const config = await readFile(path.join(dir, "void.config.ts"), "utf8");
    expect(config).toContain('name: "my-shop"');
    const vice = await readJson(dir, "vice.json");
    expect(vice["template"]).toBe("app");
    expect(vice["examples"]).toEqual([]);
    expect(typeof vice["version"]).toBe("string");
    expect(VICE_JSON_SCHEMA_URL).toBe("https://ryuzcorp.com/vice/schemas/vice.json");
    expect(vice["$schema"]).toBe(VICE_JSON_SCHEMA_URL);
    expect(await fileExists(path.join(dir, "node_modules"))).toBe(false);
    expect(await fileExists(path.join(dir, ".git"))).toBe(false);
    // The bundle ships `.gitignore` as `_gitignore`; create restores it.
    expect(await fileExists(path.join(dir, ".gitignore"))).toBe(true);
    expect(await fileExists(path.join(dir, "_gitignore"))).toBe(false);
  });

  test("create game generates a standalone project without examples", async () => {
    const dir = path.join(await tempDir("vice-create-game-"), "my-game");
    const result = await runCreate(
      { dir, template: "game", examples: [], pm: "bun", install: false, git: false },
      { quiet: true },
    );
    expect(result.template).toBe("game");
    expect(result.examples).toEqual([]);
    expect(result.files).toEqual([]);
    const pkg = await readJson(dir, "package.json");
    expect(pkg["name"]).toBe("my-game");
    const deps = pkg["dependencies"];
    expect(isRecord(deps) && typeof deps["@typeonce/ritmo-browser"] === "string").toBe(true);
    const vice = await readJson(dir, "vice.json");
    expect(vice["template"]).toBe("game");
    expect(vice["examples"]).toEqual([]);
    expect(await fileExists(path.join(dir, ".gitignore"))).toBe(true);
    expect(await fileExists(path.join(dir, "_gitignore"))).toBe(false);
  });

  test("create game refuses examples", async () => {
    const dir = path.join(await tempDir("vice-create-game-ex-"), "my-game");
    await expect(
      runCreate(
        { dir, template: "game", examples: ["photos"], pm: "bun", install: false, git: false },
        { quiet: true },
      ),
    ).rejects.toThrow(/no examples/);
    expect(await fileExists(dir)).toBe(false);
  });

  test("add refuses the game template", async () => {
    const dir = path.join(await tempDir("vice-game-add-"), "my-game");
    await runCreate(
      { dir, template: "game", examples: [], pm: "bun", install: false, git: false },
      { quiet: true },
    );
    await expect(runAdd({ dir, examples: ["photos"] }, { quiet: true })).rejects.toThrow(
      /game template has no examples/,
    );
  });

  test("create refuses a non-empty directory", async () => {
    const dir = await tempDir("vice-full-");
    await runCreate(
      { dir, template: "app", examples: [], pm: "bun", install: false, git: false },
      { quiet: true },
    );
    await expect(
      runCreate(
        { dir, template: "app", examples: [], pm: "bun", install: false, git: false },
        { quiet: true },
      ),
    ).rejects.toThrow(CliError);
  });

  test("create website then add newsletter merges bindings", async () => {
    const dir = path.join(await tempDir("vice-site-"), "site");
    await runCreate(
      { dir, template: "website", examples: [], pm: "bun", install: false, git: false },
      { quiet: true },
    );
    const result = await runAdd({ dir, examples: ["newsletter"] }, { quiet: true });
    expect(result.template).toBe("website");
    expect(result.added).toContain("newsletter");
    const config = await readFile(path.join(dir, "void.config.ts"), "utf8");
    expect(config).toContain("d1_databases");
    const vice = await readJson(dir, "vice.json");
    expect(vice["examples"]).toEqual(["newsletter"]);
  });

  test("add resolves requires and records them", async () => {
    const dir = path.join(await tempDir("vice-app-"), "shop");
    await runCreate(
      { dir, template: "app", examples: ["contact-form"], pm: "bun", install: false, git: false },
      { quiet: true },
    );
    const result = await runAdd({ dir, examples: ["photos"] }, { quiet: true });
    expect(result.added).toEqual(["passkeys", "photos"]);
    const vice = await readJson(dir, "vice.json");
    expect(vice["examples"]).toEqual(["contact-form", "passkeys", "photos"]);
    expect(await fileExists(path.join(dir, "pages", "contact.tsx"))).toBe(true);
  });

  test("add refuses cross-template examples", async () => {
    const dir = path.join(await tempDir("vice-x-"), "shop");
    await runCreate(
      { dir, template: "app", examples: [], pm: "bun", install: false, git: false },
      { quiet: true },
    );
    await expect(runAdd({ dir, examples: ["blog"] }, { quiet: true })).rejects.toThrow(/website/);
  });

  test("detectTemplate prefers vice.json, then tree markers", async () => {
    const app = path.join(await tempDir("vice-dt-"), "a");
    await runCreate(
      { dir: app, template: "app", examples: [], pm: "bun", install: false, git: false },
      { quiet: true },
    );
    expect(await detectTemplate(app)).toBe("app");
    const game = path.join(await tempDir("vice-dt-"), "g");
    await runCreate(
      { dir: game, template: "game", examples: [], pm: "bun", install: false, git: false },
      { quiet: true },
    );
    expect(await detectTemplate(game)).toBe("game");
    await rm(path.join(game, "vice.json"));
    expect(await detectTemplate(game)).toBe("game");
    const bare = await tempDir("vice-bare-");
    await expect(detectTemplate(bare)).rejects.toThrow(/cannot detect/);
  });
});

describe("bundled assets", () => {
  test("every bundled example applies onto its bundled template", async () => {
    const data = await listData();
    expect(data.templates.map((t) => t.name)).toContain("game");
    expect(data.examples.some((e) => e.template === "game")).toBe(false);
    expect(data.examples.length).toBeGreaterThan(0);
    for (const example of data.examples) {
      const tree = await tempDir(`vice-bundle-${example.name}-`);
      const { copyTemplateTree } = await import("../src/util.ts");
      await copyTemplateTree(templateDir(example.template), tree);
      const result = await applyExamples({
        treeDir: tree,
        examplesDir: examplesDir(),
        names: [example.name],
        template: example.template as "app" | "website",
      });
      expect(result.files.length).toBeGreaterThan(0);
    }
  }, 60_000);

  test("bundled templates match the repo source file list", async () => {
    const skipDirs: Record<string, true> = {
      node_modules: true,
      dist: true,
      out: true,
      ".astro": true,
      ".cache": true,
      ".cloudflare": true,
      ".wrangler": true,
      coverage: true,
      ".void": true,
      ".vite-hooks": true,
      ".git": true,
    };
    async function relFiles(root: string): Promise<string[]> {
      const out: string[] = [];
      async function walk(dir: string, rel: string): Promise<void> {
        for (const entry of await readdir(dir, { withFileTypes: true })) {
          // The bundle stores `.gitignore` as `_gitignore` (npm strips
          // dot-gitignore files); compare under the restored name.
          const name = entry.name === "_gitignore" ? ".gitignore" : entry.name;
          const relPath = rel === "" ? name : `${rel}/${name}`;
          if (entry.isDirectory()) {
            if (skipDirs[entry.name]) continue;
            await walk(path.join(dir, entry.name), relPath);
          } else if (entry.isFile()) {
            if (entry.name.endsWith(".lock") || entry.name.endsWith(".lockb")) continue;
            out.push(relPath);
          }
        }
      }
      await walk(root, "");
      return out.sort();
    }
    const repoRoot = path.resolve(PKG, "..", "..");
    for (const template of TEMPLATES) {
      expect(await relFiles(templateDir(template))).toEqual(
        await relFiles(path.join(repoRoot, "templates", template)),
      );
    }
  });
});

describe("mcp", () => {
  test("initialize, list, schema, ping", async () => {
    const init = await handleMcpRequest({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {},
    });
    expect(init?.["result"]).toMatchObject({ capabilities: { tools: {} } });
    const toolsResponse = await handleMcpRequest({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/list",
      params: {},
    });
    if (!isRecord(toolsResponse) || !isRecord(toolsResponse["result"]))
      throw new Error("bad tools response");
    const tools = toolsResponse["result"]["tools"];
    if (!Array.isArray(tools)) throw new Error("bad tools list");
    const names = tools.map((tool) => {
      if (!isRecord(tool) || typeof tool["name"] !== "string") throw new Error("bad tool entry");
      return tool["name"];
    });
    expect(names.sort()).toEqual(["add", "create", "list", "schema"]);
    expect(await handleMcpRequest({ jsonrpc: "2.0", id: 3, method: "ping" })).toMatchObject({
      jsonrpc: "2.0",
      id: 3,
      result: {},
    });
  });

  test("unknown method and notifications", async () => {
    expect(await handleMcpRequest({ jsonrpc: "2.0", id: 1, method: "bogus/method" })).toMatchObject(
      {
        error: { code: -32601 },
      },
    );
    expect(
      await handleMcpRequest({ jsonrpc: "2.0", method: "notifications/initialized" }),
    ).toBeNull();
  });

  test("tools/call schema and list", async () => {
    const schemaText = textContent(
      await handleMcpRequest({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: "schema", arguments: { name: "create" } },
      }),
    );
    expect((JSON.parse(schemaText) as { required: string[] }).required).toContain("dir");
    const listText = textContent(
      await handleMcpRequest({
        jsonrpc: "2.0",
        id: 2,
        method: "tools/call",
        params: { name: "list", arguments: {} },
      }),
    );
    expect((JSON.parse(listText) as { examples: unknown[] }).examples.length).toBe(8);
  });

  test("tools/call unknown tool is an error result", async () => {
    const response = await handleMcpRequest({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "bogus", arguments: {} },
    });
    expect(response).toMatchObject({ result: { isError: true } });
  });
});

describe("cli subprocess", () => {
  function runBin(
    args: string[],
    runtime: string,
    script: string,
    options: { cwd?: string; env?: Record<string, string | undefined> } = {},
  ): Promise<{ exit: number; out: string; err: string }> {
    const { promise, resolve, reject } = Promise.withResolvers<{
      exit: number;
      out: string;
      err: string;
    }>();
    execFile(
      runtime,
      [script, ...args],
      { cwd: options.cwd ?? PKG, env: options.env },
      (error, stdout, stderr) => {
        const code =
          error !== null &&
          typeof error === "object" &&
          "code" in error &&
          typeof error.code === "number"
            ? error.code
            : error
              ? 1
              : 0;
        if (code !== 0 && stdout.length === 0) {
          reject(new Error(`${runtime} ${script} ${args.join(" ")} failed: ${stderr || error}`));
          return;
        }
        resolve({ exit: code, out: stdout, err: stderr });
      },
    );
    return promise;
  }

  const dist = path.join(PKG, "dist", "cli.js");

  function isolatedEnv(overrides: Record<string, string> = {}): Record<string, string | undefined> {
    const env: Record<string, string | undefined> = {};
    for (const key of ["PATH", "HOME", "TMPDIR", "TMP", "TEMP", "LANG", "LC_ALL", "SYSTEMROOT"]) {
      const value = process.env[key];
      if (value !== undefined) env[key] = value;
    }
    return { ...env, ...overrides };
  }

  async function createViaBuiltCli(
    args: string[],
    env: Record<string, string> = {},
  ): Promise<{ target: string; output: string }> {
    const root = await tempDir("create-vice-pm-");
    const target = path.join(root, "app");
    try {
      const { out, err } = await runBin(
        [...args, target, "--no-install", "--no-git"],
        "node",
        dist,
        { cwd: root, env: isolatedEnv(env) },
      );
      return { target, output: out + err };
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  }

  test("detects npm, pnpm and bun from user agent and execpath", async () => {
    const cases: [string, Record<string, string>, string][] = [
      [
        "npm user agent",
        { npm_config_user_agent: "npm/10.8.2 node/v22.12.0 linux x64" },
        "npm run dev",
      ],
      [
        "pnpm user agent",
        { npm_config_user_agent: "pnpm/9.15.0 npm/? node/v22.12.0 linux x64" },
        "pnpm dev",
      ],
      [
        "bun user agent",
        { npm_config_user_agent: "bun/1.3.3 npm/? node/v22.12.0 linux x64" },
        "bun run dev",
      ],
      ["npm execpath", { npm_execpath: "/usr/lib/node_modules/npm/bin/npm-cli.js" }, "npm run dev"],
      [
        "pnpm execpath",
        { npm_execpath: "/usr/local/lib/node_modules/pnpm/bin/pnpm.cjs" },
        "pnpm dev",
      ],
      ["bun execpath", { npm_execpath: "/home/user/.bun/bin/bun" }, "bun run dev"],
    ];
    for (const [name, env, command] of cases) {
      const { target, output } = await createViaBuiltCli([], env);
      expect(output, name).toContain(`Next: cd ${target} && ${command}`);
    }
  });

  test("explicit --pm overrides detected package manager", async () => {
    const cases: [Record<string, string>, string, string][] = [
      [{ npm_config_user_agent: "npm/10.8.2 node/v22.12.0 linux x64" }, "pnpm", "pnpm dev"],
      [{ npm_execpath: "/usr/local/lib/node_modules/pnpm/bin/pnpm.cjs" }, "npm", "npm run dev"],
      [
        { npm_config_user_agent: "pnpm/9.15.0 npm/? node/v22.12.0 linux x64" },
        "bun",
        "bun run dev",
      ],
    ];
    for (const [env, pm, command] of cases) {
      const { target, output } = await createViaBuiltCli(["--pm", pm], env);
      expect(output).toContain(`Next: cd ${target} && ${command}`);
    }
  });

  test("unknown or absent package manager falls back to bun noninteractively", async () => {
    const cases: [Record<string, string>, string][] = [
      [{}, "absent env"],
      [
        { npm_config_user_agent: "yarn/1.22.22 npm/? node/v20.11.0 linux x64" },
        "unknown user agent",
      ],
      [{ npm_execpath: "/usr/bin/yarn" }, "unknown execpath"],
    ];
    for (const [env, name] of cases) {
      const { target, output } = await createViaBuiltCli([], env);
      expect(output, name).toContain(`Next: cd ${target} && bun run dev`);
    }
  });

  test("list --json names all 8 examples", async () => {
    const { out } = await runBin(["list", "--json"], "bun", path.join(PKG, "src", "cli.ts"));
    const data = JSON.parse(out) as {
      examples: { name: string; template: string }[];
      templates: { name: string }[];
    };
    expect(data.templates.map((t) => t.name).sort()).toEqual(["app", "game", "website"]);
    expect(data.examples.some((e) => e.template === "game")).toBe(false);
    expect(data.examples.map((e) => e.name)).toEqual([
      "blog",
      "contact-form",
      "landing",
      "list-form",
      "newsletter",
      "passkeys",
      "photos",
      "stripe-checkout",
    ]);
  });

  test("dist bundle runs under node", async () => {
    if (!(await fileExists(dist))) return;
    const { out } = await runBin(["list", "--json"], "node", dist);
    const data = JSON.parse(out) as { examples: unknown[] };
    expect(data.examples.length).toBe(8);
  });
});
