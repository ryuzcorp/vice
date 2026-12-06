import path from "node:path";
import { fileURLToPath } from "node:url";

// import.meta.dir exists under bun but not node: derive the directory
// from the module URL so the same code works in both runtimes.
const HERE = path.dirname(fileURLToPath(import.meta.url));

// Package root holds the bundled templates/ and examples/ (copied at build
// time from ../../templates and ../../examples). This resolves one level
// above both src/ (dev, under bun) and dist/ (the bundled CLI), so the
// same code finds its assets either way.
function packageRoot(): string {
  return path.resolve(HERE, "..");
}

export function templatesDir(): string {
  return path.join(packageRoot(), "templates");
}

export function examplesDir(): string {
  return path.join(packageRoot(), "examples");
}

export function templateDir(template: string): string {
  return path.join(templatesDir(), template);
}

export function packageJsonPath(): string {
  return path.join(packageRoot(), "package.json");
}
