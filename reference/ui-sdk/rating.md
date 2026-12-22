# rating

> The score, as stars.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Rating } from "@ilha/ui-sdk/rating";`

Import any other part you render by name from the same module.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Rating` (root) — The score, as stars.
- `RatingItem` — One star, which shows how much of the score reaches it.

## Options (`Rating`)

- `value?`: `number | null | undefined` — The score.
- `defaultValue?`: `number | null | undefined` — The score at first, when uncontrolled.
- `onValueChange?`: `((value: number | null, details: ChangeDetails<RatingValueChangeReason>) => void) | undefined` — Runs when a user or a form reset wants to change the score.
- `max?`: `number | undefined` (default `5`) — How many stars there are.
- `step?`: `number | undefined` (default `1`) — The smallest change, as a fraction of a star: `0.5` makes half stars, each half its own radio.
- `deselectable?`: `boolean | undefined` — Lets a press on the checked star clear the score.
- `disabled?`: `boolean | undefined` — Disables every star: they can't be focused or changed, and the score isn't submitted.
- `readOnly?`: `boolean | undefined` — Shows the score as an image, named by `getValueLabel`, that can't be changed.
- `required?`: `boolean | undefined` — Blocks form submission until there's a score, with the browser's own message.
- `name?`: `string | undefined` — The name the score submits under.
- `form?`: `string | undefined` — The id of a form to belong to, when the rating isn't inside that form.
- `loop?`: `boolean | undefined` (default `false`) — Whether arrow keys wrap from the last star to the first.
- `previewOnHover?`: `boolean | undefined` (default `true`) — Whether a pointer over the stars previews the score it would pick.
- `getValueLabel?`: `((value: number, max: number) => string) | undefined` (default `(value) => value === 1 ? "1 star" : `${value} stars``) — Names a score, for each star's radio and for a read-only rating.
- `controller?`: `RatingController` — Sets the score from anywhere.

## State (`RatingState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `number | null` — The score, or `null` before anyone rates.
- `highlighted`: `number | null` — The score a pointer previews over the stars, or `null` while none does.
- `disabled`: `boolean` — Whether the rating is disabled, by itself or by a `<fieldset>`.
- `readOnly`: `boolean` — Whether the rating only shows its score.
- `required`: `boolean` — Whether a form won't submit until there's a score.

## Example

```tsx
import { Rating, RatingItem } from "@ilha/ui-sdk/rating";

export function DemoRating() {
  return (
    <Rating defaultValue={3} max={5} aria-label="Rate this">
      {[0, 1, 2, 3, 4].map((index) => (
        <RatingItem key={index}>★</RatingItem>
      ))}
    </Rating>
  );
}
```

