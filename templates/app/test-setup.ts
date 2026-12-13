import { vi } from "vite-plus/test";

// Vitest runs tests directly without compiling StyleX build-time CSS.
// Stub `stylex.create()` to the identity so component render tests assert
// markup cleanly; real CSS is emitted by `vp dev` / `vp build`.
vi.mock("@stylexjs/stylex", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@stylexjs/stylex")>();
  return {
    ...actual,
    create: (styles: Record<string, unknown>) => styles,
  };
});
