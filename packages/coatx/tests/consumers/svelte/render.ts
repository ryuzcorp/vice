import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type { Component } from "svelte";
import { compile } from "svelte/compiler";
import { render } from "svelte/server";

const source = await readFile(
  path.join(import.meta.dirname, "component.svelte"),
  "utf-8"
);

const compiled = compile(source, { generate: "server" });

const outPath = path.join(import.meta.dirname, "component.ssr.mjs");

await writeFile(outPath, `${compiled.js.code}\n`);

// String() widens the type (not a literal) so TypeScript does not try to
// resolve the module at check time; the file is generated above at render time.
const ssrSpecifier = String("./component.ssr.mjs");
const component: { default: Component } = await import(ssrSpecifier);
const { body } = render(component.default);

console.log(body);
