import * as stylex from "@stylexjs/stylex";

/**
 * Scope marker for collapsible ancestor-state rules. `collapsible()` applies
 * this to its root (a `<div>` for ui-sdk or a native `<details>`), so panel
 * and chevron styles can follow an ancestor `<details[open]>` without leaking
 * onto other disclosures. A file-scoped marker (not `defaultMarker`) keeps
 * app markers from tripping coatx rules.
 */
export const collapsibleMarker = stylex.defineMarker();
