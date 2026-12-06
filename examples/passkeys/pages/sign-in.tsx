// The sign-in page: create an account or sign in with a passkey, no
// password anywhere. Each button starts a ceremony with the page action,
// talks to the device with `navigator.credentials`, and finishes with the
// action again; success lands on `/members`.
import { SegmentedControl, SegmentedControlItem } from "@ilha/ui-sdk/segmented-control";
import { Link } from "@ilha/void";
import * as stylex from "@stylexjs/stylex";
import { alert } from "coatx/alert";
import { button } from "coatx/button";
import { card, cardContent, cardDescription, cardHeader, cardTitle } from "coatx/card";
import { field, fieldDescription, fieldLabel } from "coatx/field";
import { input } from "coatx/input";
import { segmentedControl, segmentedControlItem } from "coatx/segmented-control";
import { atom, watch } from "ilha";

import type { Props } from "./sign-in.server.ts";
import { friendlyError, loginWithPasskey, registerWithPasskey, signOut } from "./_ceremony.ts";

const TABS = [
  { value: "register", label: "Create account" },
  { value: "login", label: "Sign in" },
] as const;

type Mode = (typeof TABS)[number]["value"];

// Page chrome in StyleX (stack, centered confirmation, action rows);
// surfaces and controls are coatx recipes.
const styles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  center: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    paddingBlock: "1.5rem",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  actions: {
    display: "flex",
    flexDirection: {
      default: "column",
      "@media (min-width: 40rem)": "row",
    },
    gap: "0.5rem",
    width: "100%",
  },
  action: {
    flexGrow: 1,
  },
  narrow: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    maxWidth: "20rem",
    width: "100%",
  },
});

function SignedIn({ handle, displayName }: { handle: string; displayName: string }) {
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
    <section aria-label="Signed in" class={card()}>
      <div class={cardContent()}>
        <div class={stylex.attrs(styles.center).class}>
          <h1 class={cardTitle()}>You are signed in{displayName ? `, ${displayName}` : ""}</h1>
          <p class={cardDescription()}>
            Signed in as “{handle}” with a passkey. No password to lose or leak.
          </p>
          <div class={stylex.attrs(styles.narrow).class}>
            <Link href="/members" class={button({ class: stylex.attrs(styles.action).class })}>
              Go to members
            </Link>
            <button
              type="button"
              onclick={() => {
                void leave();
              }}
              disabled={busy()}
              class={button({
                variant: "ghost",
                class: stylex.attrs(styles.action).class,
              })}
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
      </div>
    </section>
  );
}

function Ceremony() {
  const mode = atom<Mode>("register");
  const name = atom("");
  const busy = atom(false);
  const error = atom<string | null>(null);
  const supported = atom(true);
  watch.once(() => {
    if (typeof window !== "undefined" && !("PublicKeyCredential" in window)) {
      supported.set(false);
    }
  });

  async function go(next: Mode) {
    if (busy() || !supported()) {
      return;
    }
    if (next === "register" && !name().trim()) {
      error.set("Enter a name for your account first.");
      return;
    }
    busy.set(true);
    error.set(null);
    try {
      if (next === "register") {
        await registerWithPasskey(name().trim());
      } else {
        await loginWithPasskey(name().trim());
      }
      window.location.href = "/members";
    } catch (e) {
      error.set(friendlyError(e));
      busy.set(false);
    }
  }

  function choose(next: Mode | null) {
    if (next === null) {
      return;
    }
    mode.set(next);
    error.set(null);
  }

  return (
    <div class={stylex.attrs(styles.stack).class}>
      <section aria-labelledby="sign-in-heading" class={card()}>
        <div class={cardHeader()}>
          <h1 id="sign-in-heading" class={cardTitle()}>
            Sign in with a passkey
          </h1>
          <p class={cardDescription()}>
            No password to remember. Your phone or computer checks it is you — Face ID, a
            fingerprint, or a PIN.
          </p>
        </div>
        <div class={cardContent()}>
          <div class={stylex.attrs(styles.form).class}>
            <SegmentedControl
              aria-label="Create account or sign in"
              value={mode()}
              onValueChange={(next) => choose(next)}
              class={segmentedControl()}
            >
              {TABS.map((tab) => (
                <SegmentedControlItem
                  key={tab.value}
                  value={tab.value}
                  class={(state) => segmentedControlItem({ checked: state.checked })}
                >
                  {tab.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <div class={field()}>
              <label for="passkey-name" class={fieldLabel()}>
                {mode() === "register" ? "Pick a name — that is your account" : "Your name"}
              </label>
              <input
                id="passkey-name"
                name="username"
                type="text"
                autocomplete="username webauthn"
                placeholder={
                  mode() === "register" ? "e.g. Sam" : "e.g. Sam (or blank on this device)"
                }
                value={name()}
                oninput={(event) => name.set(event.currentTarget.value)}
                disabled={busy() || !supported()}
                maxlength={40}
                class={input()}
              />
              <p class={fieldDescription()}>
                {mode() === "register"
                  ? "Anyone visiting your app picks their own name and adds a passkey on their device."
                  : "Leave it blank if this device already remembers you."}
              </p>
            </div>
            <button
              type="button"
              onclick={() => {
                void go(mode());
              }}
              disabled={busy() || !supported()}
              class={button()}
            >
              {busy()
                ? "Check your device…"
                : mode() === "register"
                  ? "Create account with passkey"
                  : "Sign in with passkey"}
            </button>
            {error() ? (
              <p role="alert" class={alert({ variant: "destructive" })}>
                <span>{error()}</span>
              </p>
            ) : null}
            {!supported() ? (
              <p role="alert" class={alert()}>
                <span>
                  This browser cannot use passkeys. Open this page in a recent Safari, Chrome, Edge,
                  or Firefox instead.
                </span>
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function SignIn({ viewer }: Props) {
  if (viewer) {
    return <SignedIn handle={viewer.handle} displayName={viewer.displayName} />;
  }
  return <Ceremony />;
}
