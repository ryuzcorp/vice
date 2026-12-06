// The members-only page. The loader sends signed-out visitors to
// `/sign-in`, so this component only ever renders for a signed-in member.
import { Link } from "@ilha/void";
import * as stylex from "@stylexjs/stylex";
import { alert } from "coatx/alert";
import { button } from "coatx/button";
import { card, cardContent, cardDescription, cardHeader, cardTitle } from "coatx/card";
import { atom } from "ilha";

import type { Props } from "./members.server.ts";
import { friendlyError, signOut } from "./_ceremony.ts";

// Page chrome in StyleX (stack, visit rows, action row); surfaces are coatx.
const styles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  visitList: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    marginBlock: 0,
  },
  visitRow: {
    display: "flex",
    gap: "0.5rem",
  },
  visitValue: {
    marginBlock: 0,
    marginInline: 0,
  },
  actions: {
    display: "flex",
    flexDirection: {
      default: "column",
      "@media (min-width: 40rem)": "row",
    },
    gap: "0.5rem",
  },
  action: {
    flexGrow: 1,
  },
});

export default function Members({ viewer }: Props) {
  const busy = atom(false);
  const error = atom<string | null>(null);

  async function leave() {
    if (busy()) {
      return;
    }
    busy.set(true);
    error.set(null);
    try {
      await signOut();
      window.location.href = "/";
    } catch (e) {
      error.set(friendlyError(e));
      busy.set(false);
    }
  }

  return (
    <div class={stylex.attrs(styles.stack).class}>
      <section aria-labelledby="members-heading" class={card()}>
        <div class={cardHeader()}>
          <h1 id="members-heading" class={cardTitle()}>
            Members
          </h1>
          <p class={cardDescription()}>
            Welcome back, {viewer.displayName} — this page is only for signed-in members.
          </p>
        </div>
        <div class={cardContent()}>
          <p class={cardDescription()}>
            You proved it is you with a passkey, not a password. Put whatever is members-only here:
            your app's real content starts where this card ends.
          </p>
        </div>
      </section>
      <section aria-labelledby="visit-heading" class={card()}>
        <div class={cardHeader()}>
          <h2 id="visit-heading" class={cardTitle()}>
            Your visit
          </h2>
        </div>
        <div class={cardContent()}>
          <dl class={stylex.attrs(styles.visitList).class}>
            <div class={stylex.attrs(styles.visitRow).class}>
              <dt class={cardDescription()}>Signed in as</dt>
              <dd class={stylex.attrs(styles.visitValue).class}>{viewer.handle}</dd>
            </div>
            <div class={stylex.attrs(styles.visitRow).class}>
              <dt class={cardDescription()}>How</dt>
              <dd class={stylex.attrs(styles.visitValue).class}>Passkey on your device</dd>
            </div>
          </dl>
          <div class={stylex.attrs(styles.actions).class}>
            <Link
              href="/"
              class={button({
                variant: "ghost",
                class: stylex.attrs(styles.action).class,
              })}
            >
              Back home
            </Link>
            <button
              type="button"
              onclick={() => {
                void leave();
              }}
              disabled={busy()}
              class={button({ class: stylex.attrs(styles.action).class })}
            >
              {busy() ? "Signing out…" : "Sign out"}
            </button>
          </div>
          {error() ? (
            <p role="alert" class={alert({ variant: "destructive" })}>
              <span>{error()}</span>
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
