# aspect-ratio

> Fixed-ratio media frame recipes for images, video, and embeds.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { aspectRatio, aspectRatioContent } from "coatx/aspect-ratio";`

## Recipes

- `aspectRatioStyles` — Compiled StyleX style map
- `aspectRatio()` — Fixed-ratio container (`ratio`: `"16/9"`, `"4/3"`, `"1/1"`, `"21/9"`, `"3/2"`, `"9/16"`)
- `aspectRatioContent()` — Inset stretched media slot for `<img>`, `<video>`, or `<iframe>`

## Options (`aspectRatio`)

- `ratio?`: `"16/9" | "4/3" | "1/1" | "21/9" | "3/2" | "9/16" | undefined` (default `"16/9"`)

## Example

```tsx
import { aspectRatio, aspectRatioContent } from "coatx/aspect-ratio";

export const VideoFrame = () => (
  <div class={aspectRatio({ ratio: "16/9" })}>
    <img src="/cover.jpg" alt="Preview" class={aspectRatioContent()} />
  </div>
);
```


Also exported: `aspectRatioStyles` — compiled StyleX maps for direct composition.
