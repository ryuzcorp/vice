import { readdir } from "node:fs/promises";
import { loadExampleMeta } from "../../../scripts/apply-example.ts";
import { examplesDir } from "./paths.ts";
import { fileExists } from "./util.ts";

export interface TemplateInfo {
  name: string;
  title: string;
  summary: string;
}

export const TEMPLATES: TemplateInfo[] = [
  {
    name: "app",
    title: "App",
    summary: "Interactive app: Ilha islands, Void full-stack routes, D1 database, PWA shell.",
  },
  {
    name: "website",
    title: "Website",
    summary:
      "Content site: Astro with the Ilha integration, prerendered pages, content collections.",
  },
  {
    name: "game",
    title: "Game",
    summary: "Static Canvas 2D game: Vite, 60 Hz ritmo simulation, keyboard controls.",
  },
];

export interface ExampleInfo {
  name: string;
  title: string;
  summary: string;
  template: string;
  requires: string[];
}

export interface ListData {
  templates: TemplateInfo[];
  examples: ExampleInfo[];
}

export async function listData(root = examplesDir()): Promise<ListData> {
  if (!(await fileExists(root)))
    throw new Error(`examples not found: ${root} (run "bun run build" first to bundle templates)`);
  const names = (await readdir(root, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  const examples: ExampleInfo[] = [];
  for (const name of names) {
    const meta = await loadExampleMeta(root, name);
    examples.push({
      name: meta.name,
      title: meta.title,
      summary: meta.summary,
      template: meta.template,
      requires: meta.requires ?? [],
    });
  }
  return { templates: TEMPLATES, examples };
}
