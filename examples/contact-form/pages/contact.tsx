import { Form, useForm } from "@ilha/void";
import * as stylex from "@stylexjs/stylex";
import { alert, alertTitle } from "coatx/alert";
import { button } from "coatx/button";
import { card, cardContent, cardDescription, cardHeader, cardTitle } from "coatx/card";
import { field, fieldError, fieldLabel } from "coatx/field";
import { input } from "coatx/input";
import { textarea } from "coatx/textarea";
import { atom, batch, watch } from "ilha";

import { MAX_EMAIL, MAX_MESSAGE, MAX_NAME } from "./_contact.ts";

// Page chrome in StyleX (stack, form rhythm); surfaces are coatx recipes.
const styles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    minWidth: 0,
  },
  submit: {
    minHeight: "2.75rem",
    width: "100%",
  },
});

export default function Contact() {
  const sent = useForm("/contact" as string, { name: "", email: "", message: "" });
  // A success clears the typed text (form state survives the prop refresh)
  // and flips the page to its thank-you state. Validation failures never
  // set `wasSuccessful`, so the text stays for fixing. `cleared` makes the
  // clear one-shot: `wasSuccessful` stays set until the next submit, and a
  // render in between must not wipe text typed for that submit.
  const cleared = atom(false);
  if (sent.pending && cleared()) {
    cleared.set(false);
  }
  if (sent.wasSuccessful && !cleared()) {
    batch(() => {
      cleared.set(true);
      sent.setData("name", "");
      sent.setData("email", "");
      sent.setData("message", "");
    });
  }
  const thanks = sent.wasSuccessful && !sent.pending;
  // The form is server-rendered, but its handler exists only after the
  // client hydrates: a click before that would be lost. Controls stay
  // disabled until then.
  const mounted = atom(false);
  watch.once(() => {
    if (typeof window === "undefined") {
      return;
    }
    mounted.set(true);
  });

  return (
    <div class={stylex.attrs(styles.stack).class}>
      <section aria-labelledby="contact-title" class={card()}>
        <div class={cardHeader()}>
          <h1 id="contact-title" class={cardTitle()}>
            Contact
          </h1>
          <p class={cardDescription()}>
            Send us a message — it lands in our inbox and we get an email about it.
          </p>
        </div>
        <div class={cardContent()}>
          {thanks ? (
            <div role="status" class={alert({ variant: "success" })}>
              <p class={alertTitle()}>Thanks — your message was sent.</p>
            </div>
          ) : null}
          <Form form={sent}>
            <fieldset disabled={!mounted()} class={stylex.attrs(styles.form).class}>
              <div class={field()}>
                <label for="contact-name" class={fieldLabel()}>
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autocomplete="name"
                  maxlength={MAX_NAME}
                  value={sent.data.name}
                  oninput={(event) => sent.setData("name", event.currentTarget.value)}
                  placeholder="Ada Lovelace"
                  aria-invalid={sent.errors.name ? true : undefined}
                  class={input({ invalid: Boolean(sent.errors.name) })}
                />
                {sent.errors.name ? <p class={fieldError()}>{sent.errors.name}</p> : null}
              </div>
              <div class={field()}>
                <label for="contact-email" class={fieldLabel()}>
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  maxlength={MAX_EMAIL}
                  value={sent.data.email}
                  oninput={(event) => sent.setData("email", event.currentTarget.value)}
                  placeholder="ada@example.com"
                  aria-invalid={sent.errors.email ? true : undefined}
                  class={input({ invalid: Boolean(sent.errors.email) })}
                />
                {sent.errors.email ? <p class={fieldError()}>{sent.errors.email}</p> : null}
              </div>
              <div class={field()}>
                <label for="contact-message" class={fieldLabel()}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxlength={MAX_MESSAGE}
                  value={sent.data.message}
                  oninput={(event) => sent.setData("message", event.currentTarget.value)}
                  placeholder="What can we help with?"
                  aria-invalid={sent.errors.message ? true : undefined}
                  class={textarea({ invalid: Boolean(sent.errors.message) })}
                />
                {sent.errors.message ? <p class={fieldError()}>{sent.errors.message}</p> : null}
              </div>
              <button
                type="submit"
                disabled={sent.pending}
                class={button({ class: stylex.attrs(styles.submit).class })}
              >
                {sent.pending ? "Sending…" : "Send message"}
              </button>
            </fieldset>
          </Form>
        </div>
      </section>
    </div>
  );
}
