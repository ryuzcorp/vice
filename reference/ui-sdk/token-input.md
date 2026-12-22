# token-input

> Text with tokens in it, like an email's recipients.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { TokenInput } from "@ilha/ui-sdk/token-input";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/input` — `input()`, `inputGroup()`, `inputAddon()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `TokenInput` (root) — Text with tokens in it, like an email's recipients.
- `TokenInputEditor` — The text you type, with the tokens in it.
- `TokenInputToken` — One token.
- `TokenInputTokenRemove` — Removes the token.

## Options (`TokenInput`)

- `value?`: `TokenInputValue | undefined` — The value.
- `defaultValue?`: `TokenInputValue | undefined` — The value at first, when uncontrolled.
- `onValueChange?`: `((value: TokenInputValue, details: TokenInputValueChangeDetails) => void) | undefined` — Runs when typing, pasting, a menu, undo or a controller wants to change the value.
- `onSubmit?`: `((value: TokenInputValue, details: TokenInputSubmitDetails) => void) | undefined` — Runs on the submit shortcut, unless an input method is composing or a trigger menu is open.
- `submitShortcut?`: `"enter" | "mod+enter" | undefined` (default `"enter"`) — Which keys submit: `"enter"`, with Shift+Enter for a new line, or `"mod+enter"`, with Enter for a new line, which many Japanese and Chinese writers prefer.
- `tokenDeletion?`: `"select" | "whole" | "revert" | undefined` (default `"whole"`) — How Backspace and Delete treat a token next to the caret.
- `copy?`: `"label" | "codec" | undefined` (default `"codec"`) — What copying writes as plain text: `"codec"` keeps tokens through any app that pastes text, `"label"` writes what people read.
- `codec?`: `TokenCodec | undefined` (default ``[@label](type:value)``) — How tokens become text and back, for the clipboard and forms.
- `getTokenDescription?`: `((token: Token) => string) | undefined` (default `the type, and "loading" while pending`) — What a token says to screen readers besides its label, like its kind and status.
- `history?`: `UndoStackOptions | undefined` — Undo history: how many steps it keeps, and how long a typing pause starts a new step.
- `disabled?`: `boolean | undefined` — Disables the input: it can't be focused or changed, and isn't submitted.
- `readOnly?`: `boolean | undefined` — Keeps the input focusable and submitted, but stops changes.
- `required?`: `boolean | undefined` — Blocks form submission while the input is empty.
- `name?`: `string | undefined` — The name the codec text submits under.
- `form?`: `string | undefined` — The id of a form to belong to, when the input isn't inside it.
- `controller?`: `TokenInputController` — Reads, edits and focuses the input from anywhere.
- `renderToken?`: `((token: Token) => View) | undefined` — Renders each token the core can't show as text.

## Example

```tsx
import { TokenInput, TokenInputEditor } from "@ilha/ui-sdk/token-input";
import { input } from "coatx/input";

export function DemoTokenInput() {
  return (
    <TokenInput defaultValue={["ada@example.com"]} aria-label="Recipients">
      <TokenInputEditor placeholder="Add recipient" class={input()} />
    </TokenInput>
  );
}
```

