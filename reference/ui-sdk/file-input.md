# file-input

> The root: it holds the files, and renders the hidden file input that opens the picker and that a form submits.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { FileInput } from "@ilha/ui-sdk/file-input";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/button` — `button()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `FileInput` (root) — The root: it holds the files, and renders the hidden file input that opens the picker and that a form submits.
- `FileInputDropzone` — Takes dropped and pasted files.
- `FileInputItem` — One file.
- `FileInputItemRemove` — Removes its item's file, or the `file` it's given.
- `FileInputList` — The files, as a list.
- `FileInputTrigger` — Opens the file picker.

## Options (`FileInput`)

- `accept?`: `string | readonly string[] | undefined` — The files to accept, like the `accept` attribute: MIME types (`"image/png"`), wildcards (`"image/*"`) and extensions (`".pdf"`), in a comma-separated string or an array.
- `maxFiles?`: `number | undefined` — The most files accepted at a time.
- `maxSize?`: `number | undefined` — The largest size accepted, in bytes.
- `minSize?`: `number | undefined` — The smallest size accepted, in bytes.
- `validate?`: `((file: File, batch: { accepted: readonly File[]; }) => string | void | null | undefined) | undefined` — A check of your own.
- `value?`: `File[] | undefined` — The files, to control the file input.
- `defaultValue?`: `File[] | undefined` (default `[]`) — The files at first, when uncontrolled.
- `onValueChange?`: `((value: File[], details: FileInputValueChangeDetails) => void) | undefined` — Runs when files are added or removed, with what changed in the details.
- `onReject?`: `((rejected: FileRejection[], details: CommitDetails<FileInputValueChangeReason>) => void) | undefined` — Runs when files fail the checks, after `onValueChange`, with every reason each failed, even when none were accepted.
- `multiple?`: `boolean | undefined` (default `false`) — Holds more than one file.
- `directory?`: `boolean | undefined` — Picks a whole folder, with every file inside it.
- `capture?`: `boolean | "user" | "environment" | undefined` — Opens the camera on phones instead of the files: `"user"` for the front camera, `"environment"` for the back one, or `true` for the default one.
- `name?`: `string | undefined` — The name the files submit under.
- `form?`: `string | undefined` — The id of a form to belong to, when it isn't inside that form.
- `required?`: `boolean | undefined` — Blocks form submission until it holds a file, with the browser's own message.
- `disabled?`: `boolean | undefined` — Disables it like a native control: the trigger can't be focused or used, drops and pastes are ignored, and nothing is submitted.
- `announcement?`: `((change: FileInputChange) => string | null | undefined) | undefined` (default `"2 files accepted. 1 file rejected.", or "photo.png removed."`) — What screen readers hear after a change.
- `controller?`: `FileInputController` — Adds and removes files from anywhere.

## State (`FileInputState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `readonly File[]` — The files it holds.
- `disabled`: `boolean` — Whether it's disabled, by itself or by a `<fieldset>`.
- `required`: `boolean` — Whether a form won't submit while it holds no files.
- `dragging`: `boolean` — Whether files are being dragged over one of its drop zones.

## Example

```tsx
import { FileInput, FileInputList, FileInputTrigger } from "@ilha/ui-sdk/file-input";
import { button } from "coatx/button";

export function DemoFileInput() {
  return (
    <FileInput accept="image/*">
      <FileInputTrigger class={button({ variant: "outline" })}>Choose photo</FileInputTrigger>
      <FileInputList />
    </FileInput>
  );
}
```

