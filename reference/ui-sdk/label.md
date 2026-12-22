# label

> A native <label> that names any control, by `for` or by wrapping it.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Label } from "@ilha/ui-sdk/label";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/label` — `label()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Label` (root) — A native <label> that names any control, by `for` or by wrapping it.

## Options (`Label`)

- `id?`: `string | number | boolean | null | undefined`
- `title?`: `string | number | boolean | null | undefined`
- `lang?`: `string | number | boolean | null | undefined`
- `dir?`: `string | number | boolean | null | undefined`
- `hidden?`: `string | number | boolean | null | undefined`
- `tabindex?`: `string | number | null | undefined`
- `role?`: `string | number | boolean | null | undefined`
- `slot?`: `string | number | boolean | null | undefined`
- `part?`: `string | number | boolean | null | undefined`
- `accesskey?`: `string | number | boolean | null | undefined`
- `contenteditable?`: `string | number | boolean | null | undefined`
- `draggable?`: `string | number | boolean | null | undefined`
- `spellcheck?`: `string | number | boolean | null | undefined`
- `translate?`: `string | number | boolean | null | undefined`
- `inert?`: `string | number | boolean | null | undefined`
- `popover?`: `string | number | boolean | null | undefined`
- `autofocus?`: `string | number | boolean | null | undefined`
- `for?`: `string | number | boolean | null | undefined`
- `htmlFor?`: `string | number | boolean | null | undefined`
- `form?`: `string | number | boolean | null | undefined`

## Example

```tsx
import { Label } from "@ilha/ui-sdk/label";
import { input } from "coatx/input";
import { label } from "coatx/label";
import { Input } from "@ilha/ui-sdk/input";

export function DemoLabel() {
  return (
    <p>
      <Label for="demo-name" class={label()}>Name</Label>
      <Input id="demo-name" name="name" class={input()} />
    </p>
  );
}
```

