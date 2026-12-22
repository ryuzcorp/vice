# progress

> Progress bar track, animated indicator, label, and tabular value recipes.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { progress, progressTrack, progressIndicator, progressLabel, progressValue } from "coatx/progress";`

## Recipes

- `progressStyles` — Compiled StyleX style map
- `progress()` — Root wrapper
- `progressTrack()` — Background rail track
- `progressIndicator()` — Filled progress bar
- `progressLabel()` — Label slot
- `progressValue()` — Tabular percentage value slot

## Example

```tsx
import { Progress, ProgressIndicator, ProgressTrack } from "@ilha/ui-sdk/progress";
import { progress, progressIndicator, progressTrack } from "coatx/progress";

export const UploadBar = () => (
  <Progress aria-label="Upload" value={60} max={100} class={progress()}>
    <ProgressTrack class={progressTrack()}>
      <ProgressIndicator class={progressIndicator()} />
    </ProgressTrack>
  </Progress>
);
```


Also exported: `progressStyles` — compiled StyleX maps for direct composition.
