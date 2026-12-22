/** Tests for the `reference/` generator (scripts/build-reference.ts).
 *
 * - `--check` semantics: generated output matches disk, and stale edits are named.
 * - Contract limits: file names, 64 KiB hard ceiling, indexes under 8 KiB.
 * - Every ```tsx snippet in every page typechecks against the installed
 *   template packages (coatx, @ilha/ui-sdk, ilha).
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, test } from "vite-plus/test";
import { findStale, generateAll, writeFiles } from "./build-reference.ts";

const REPO = path.resolve(import.meta.dirname, "..");
const APP = path.join(REPO, "templates", "app");

const MAX_FILE_BYTES = 64 * 1024;
const MAX_INDEX_BYTES = 8 * 1024;
// Regression ceiling for single pages: the doc target is ~5 KiB, but the
// richest widgets (combobox, select, calendar …) carry more real API than
// that. The hard contract limit is 64 KiB; anything near this ceiling is a
// dump, not a reference.
const MAX_PAGE_BYTES = 10 * 1024;
// How many pages may exceed the ~5 KiB target today (see above).
const OVER_TARGET_BUDGET = 11;

const NAME_PATTERN = /^[a-z0-9][a-z0-9-]{0,38}[a-z0-9]$/;

describe("reference output matches the generator", () => {
  test("--check is green on a fresh generate", () => {
    const { files } = generateAll();
    expect(files.length).toBeGreaterThan(100);
    expect(findStale(files, REPO)).toEqual([]);
  });

  test("stale and missing files are named", () => {
    const { files } = generateAll();
    const dir = mkdtempSync(path.join(tmpdir(), "reference-check-"));
    try {
      writeFiles(files, dir);
      expect(findStale(files, dir)).toEqual([]);
      // A missing file is stale.
      rmSync(path.join(dir, files[0]!.path));
      expect(findStale(files, dir)).toEqual([files[0]!.path]);
      // So is an edited one.
      writeFiles(files, dir);
      const victim = files[1]!.path;
      writeFileSync(path.join(dir, victim), `${files[1]!.content}\n<!-- touched -->\n`);
      expect(findStale(files, dir)).toEqual([victim]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("reference contract limits", () => {
  test("names and sizes", () => {
    const { files } = generateAll();
    const overTarget: string[] = [];
    for (const file of files) {
      const [area, name] = file.path.replace(/^reference\//, "").split("/");
      expect(area === "coatx" || area === "ui-sdk").toBe(true);
      expect(name!.replace(/\.md$/, "")).toMatch(NAME_PATTERN);
      const bytes = Buffer.byteLength(file.content, "utf8");
      expect(bytes).toBeLessThanOrEqual(MAX_FILE_BYTES);
      if (name === "index.md") {
        expect(bytes).toBeLessThanOrEqual(MAX_INDEX_BYTES);
      } else {
        expect(bytes).toBeLessThanOrEqual(MAX_PAGE_BYTES);
        if (bytes > 5 * 1024) overTarget.push(`${file.path} (${bytes} bytes)`);
      }
    }
    expect(overTarget.length).toBeLessThanOrEqual(OVER_TARGET_BUDGET);
  });
});

describe("reference snippets typecheck", () => {
  test("every tsx example compiles against the template packages", () => {
    const { files } = generateAll();
    const snippets: Array<{ file: string; code: string }> = [];
    for (const page of files) {
      for (const match of page.content.matchAll(/```tsx\n([\s\S]*?)```/g)) {
        const name = page.path.replace(/^reference\//, "").replace(/\.md$/, "").replace("/", "-");
        snippets.push({ file: `${name}-${snippets.length}.tsx`, code: match[1]! });
      }
    }
    expect(snippets.length).toBe(files.length - 2); // one example per page, none in indexes
    const dir = path.join(APP, "node_modules", ".reference-check");
    rmSync(dir, { recursive: true, force: true });
    try {
      mkdirSync(dir, { recursive: true });
      for (const snippet of snippets) writeFileSync(path.join(dir, snippet.file), `${snippet.code}\n`);
      writeFileSync(
        path.join(dir, "tsconfig.json"),
        JSON.stringify({
          compilerOptions: {
            target: "ES2022",
            module: "ESNext",
            moduleResolution: "bundler",
            jsx: "react-jsx",
            jsxImportSource: "ilha",
            strict: true,
            skipLibCheck: true,
            noEmit: true,
            types: [],
          },
          include: ["*.tsx"],
        }),
      );
      let output = "";
      try {
        output = execFileSync(path.join(APP, "node_modules", ".bin", "tsc"), ["-p", dir], {
          encoding: "utf8",
          stdio: ["ignore", "pipe", "pipe"],
        });
      } catch (error) {
        const failed = error as { stdout?: string; stderr?: string };
        output = `${failed.stdout ?? ""}\n${failed.stderr ?? ""}`;
        console.error(output.slice(0, 6000));
        throw new Error(`reference snippets do not typecheck (see output above)`);
      }
      expect(output.trim()).toBe("");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 300000);
});
