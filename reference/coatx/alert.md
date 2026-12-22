# alert

> Callout banner with semantic color variants.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { alert, alertTitle, alertDescription } from "coatx/alert";`

## Recipes

- `alertStyles` — Compiled StyleX style map
- `alert()` — Alert container recipe
- `alertTitle()` — Alert heading slot
- `alertDescription()` — Alert copy slot

## Options (`alert`)

- `variant?`: `"default" | "destructive" | "success" | "warning" | "info" | undefined` (default `"default"`)

## Example

```tsx
import { alert, alertDescription, alertTitle } from "coatx/alert";

export const Notice = () => (
  <div role="alert" class={alert({ variant: "destructive" })}>
    <p class={alertTitle()}>Error</p>
    <p class={alertDescription()}>Could not save settings.</p>
  </div>
);
```


Also exported: `alertStyles` — compiled StyleX maps for direct composition.
