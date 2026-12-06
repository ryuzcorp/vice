# Contact form

This example adds a public contact form at `/contact`: name, email, and message fields save a row to D1, then the server notifies the app's owner and subscribed collaborators through the platform's notify endpoint. The form is server-validated with inline errors, and a successful send flips the page to a thank-you state.

Styling is VICE-standard: coatx recipes for surfaces and controls (`card`, `field`, `input`, `textarea`, `button`, `alert`), with a small `stylex.create` block only for page layout. No Tailwind or daisyUI classes.

## What `add_example` does

In one commit: copies `pages/_contact.ts` (shared rules + Effect Schema), `pages/contact.tsx` (the form page), `pages/contact.server.ts` (loader + action), `pages/_contact.test.tsx` (rules + render tests), and `db/migrations/0001_contact.sql` (renumbered past your migrations, never reused); adds the Contact line to `pages/_nav.ts` with the `Mail` icon.

## The Effect showcase

The action input is validated with an `effect` Schema (`ContactSchema` in `pages/_contact.ts` decodes the unknown JSON body), and the whole submission — decode, D1 insert, notify — runs as one `Effect.gen` program in `pages/contact.server.ts` with typed failures: `ContactValidationError` maps to the 422 `{ errors }` contract, a lost D1 write throws through as a 500, and the notify step is best-effort via `catchAll` (the row is the record, so a lost notification never fails the send). Client interactivity stays in Ilha atoms — `effect` never leaves the server boundary.

## The notify call

The action inserts the message first — the D1 row is the record — then POSTs to the platform-provided `OUTER_NOTIFY_URL` with the `OUTER_NOTIFY_TOKEN` bearer. Those two Worker env vars arrive on every deploy; never set them as secrets (refused) and never commit them. Recipients are never caller-controlled. The notification is best effort: a failed send never fails the submission, because the message is already saved.

On Outer, those vars are injected automatically and Outer emails whoever is subscribed.

## Customise

- Change the fields and validation messages in `pages/_contact.ts` (the rules and `MAX_…` limits), the visible labels in `pages/contact.tsx`, and the expected messages in `pages/_contact.test.tsx` — the tests pin the exact wording, so a message changed only in `_contact.ts` fails them.
- Change the notify subject and text in `pages/contact.server.ts`; keep the subject to one line (the notify endpoint refuses control characters).
- Style the thank-you state in `pages/contact.tsx`; it keys off the form's `wasSuccessful`.

## Without `add_example`

Call `examples contact-form` to get the files, then in one commit: copy each file onto the same path (rename the migration past your highest number) and add the nav line (`Mail` icon). Then `check`, `ship`, and `look_at_app` at phone width: submit an empty form, submit a bad email, then send a real message and watch the thank-you state.

## Gotchas

- Forms post to `"/contact"` — the shell owns `/`, so never point them back at `/`.
- The `CREATE TABLE IF NOT EXISTS contact` in `contact.server.ts` is a backstop for preview renders that run no migrations. Keep it in sync with the migration file; never put app state in module scope.
- The `422 { errors }` shape is the contract: return anything else and inline errors stop rendering.
- Controls render `disabled` until hydration (`mounted` atom): an early tap waits instead of firing a native GET submit. Keep the fieldset.
- Inputs keep `maxlength={MAX_…}` mirroring the rule and labels on every control; the submit button keeps a 44px (`2.75rem`) tap target.
