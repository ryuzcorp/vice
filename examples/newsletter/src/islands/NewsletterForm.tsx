import { atom, watch } from "ilha";
import { alert, alertDescription } from "coatx/alert";
import { button } from "coatx/button";
import { field, fieldError } from "coatx/field";
import { input } from "coatx/input";

import { newsletterError, postSubscription } from "../lib/newsletter.ts";

// A newsletter signup island: static HTML on first paint, hydrated in the
// browser via its `client:load` directive (see `src/pages/index.astro`).
// Islands are plain Ilha components with JSON-only props — never forward an
// Astro `<slot />` into one (Ilha components don't support slot forwarding;
// pass data through props). Layout is the coatx `field()` stack (no
// StyleX `create` here, so `bun test` can render this island uncompiled);
// the card on `/subscribe` sets the width.
export default function NewsletterForm() {
  const email = atom("");
  const error = atom<string | null>(null);
  const done = atom(false);
  const pending = atom(false);
  // Static HTML ships before the island hydrates. Until then the button is
  // disabled, so a submit can't fall back to a GET that puts the address in
  // the URL (history, logs, referrers).
  const mounted = atom(false);
  watch.once(() => {
    if (typeof window !== "undefined") {
      mounted.set(true);
    }
  });

  async function submit(event: Event) {
    event.preventDefault();
    const message = newsletterError(email());
    error.set(message);
    if (message) {
      return;
    }
    pending.set(true);
    try {
      // A rejected request resolves to a message (never throws), so an
      // offline visitor sees *Couldn't save that email* instead of a
      // spinner that just stops.
      const failure = await postSubscription(email());
      if (failure) {
        error.set(failure);
        return;
      }
      done.set(true);
    } finally {
      pending.set(false);
    }
  }

  if (done()) {
    return (
      <div role="status" class={alert({ variant: "success" })}>
        <p class={alertDescription()}>You're on the list.</p>
      </div>
    );
  }
  return (
    <form onsubmit={submit} class={field()}>
      <input
        type="email"
        name="email"
        aria-label="Email"
        placeholder="you@example.com"
        maxlength={320}
        value={email()}
        oninput={(event) => email.set(event.currentTarget.value)}
        class={input()}
      />
      <button type="submit" disabled={!mounted() || pending()} class={button()}>
        Subscribe
      </button>
      {error() ? (
        <p role="alert" class={fieldError()}>
          {error()}
        </p>
      ) : null}
    </form>
  );
}
