# image-cropper

> The root: a group around the image and its controls, busy until the image loads.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { ImageCropper } from "@ilha/ui-sdk/image-cropper";`

Import any other part you render by name from the same module.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `ImageCropper` (root) — The root: a group around the image and its controls, busy until the image loads.
- `ImageCropperFlip` — A button that mirrors the image, left to right or, with `direction="vertical"`, top to bottom.
- `ImageCropperGrid` — Lines across the selection in thirds, for CSS to draw, with `data-dragging` during a drag.
- `ImageCropperHandle` — An edge or corner of the selection, by its `position`, that resizes it in a box.
- `ImageCropperImage` — The image, from the root's `src`, turned and flipped.
- `ImageCropperRotate` — A button that turns the image a quarter clockwise.
- `ImageCropperSelection` — The crop.
- `ImageCropperViewport` — The area the image shows in.
- `ImageCropperZoom` — A range input for the zoom, from 1 to `maxZoom`.

## Options (`ImageCropper`)

- `disabled?`: `boolean | undefined` — Stops every change: the selection can't be focused, and the buttons and zoom are disabled.
- `src?`: `string | undefined` — The image's URL, like an object URL for a file someone picked.
- `shape?`: `"circle" | "rectangle" | undefined` (default `"rectangle"`) — The selection's shape, as `data-shape`.
- `controller?`: `ImageCropperController` — Sets the crop from anywhere.
- `mode?`: `"box" | "frame" | undefined` (default `"box"`) — `"box"` moves and resizes a selection over the whole image.
- `crop?`: `ImageCrop | undefined` — The crop, in the image's own pixels, from the top left of the image as it shows once turned and flipped, with its `rotation`, `flipX` and `flipY`.
- `defaultCrop?`: `ImageCrop | undefined` (default `once the image loads, a crop at `aspectRatio` in the middle: four fifths of the largest in a box, the largest in a frame`) — The crop at first, when uncontrolled.
- `onCropChange?`: `((crop: Required<ImageCrop>, details: ImageCropperCropChangeDetails) => void) | undefined` — Runs while the crop changes: on every step of a drag, a key or the wheel, and once an image loads.
- `onCropCommit?`: `((crop: Required<ImageCrop>, details: ImageCropperCropCommitDetails) => void) | undefined` — Runs once an interaction that changed the crop ends: the pointer lifts, a key is pressed, the wheel pauses.
- `aspectRatio?`: `number | undefined` — Keeps the crop's width over its height, like `1` for a square or `16 / 9`.
- `minWidth?`: `number | undefined` (default `1`) — The narrowest the crop gets, in image pixels.
- `minHeight?`: `number | undefined` (default `1`) — The shortest the crop gets, in image pixels.
- `maxZoom?`: `number | undefined` (default `10`) — How far the crop magnifies the image, where 1 is the largest crop the image allows.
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

## State (`ImageCropperState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `crop`: `Required<ImageCrop> | null` — The crop, or null until the image loads.
- `zoom`: `number` — How far the crop magnifies: 1 when it's as large as the image allows at its ratio.
- `loading`: `boolean` — Whether the image is still loading, so nothing can change yet.
- `error`: `boolean` — Whether the image failed to load.
- `dragging`: `boolean` — Whether a pointer is dragging the selection, a handle or the image.
- `mode`: `ImageCropperMode` — How the crop changes.
- `shape`: `ImageCropperShape` — The selection's shape.
- `disabled`: `boolean` — Whether the `disabled` option stops every change.

## Example

```tsx
import { ImageCropper, ImageCropperImage, ImageCropperSelection, ImageCropperViewport } from "@ilha/ui-sdk/image-cropper";

export function DemoImageCropper() {
  return (
    <ImageCropper src="/photo.jpg">
      <ImageCropperViewport>
        <ImageCropperImage alt="Photo to crop" />
        <ImageCropperSelection />
      </ImageCropperViewport>
    </ImageCropper>
  );
}
```

