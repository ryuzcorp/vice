import { Form, useForm } from "@ilha/void";
import * as stylex from "@stylexjs/stylex";
import { alert } from "coatx/alert";
import { button } from "coatx/button";
import { card, cardContent, cardDescription, cardHeader, cardTitle } from "coatx/card";
import { colors } from "coatx/tokens.stylex";
import { muted } from "coatx/typography";
import { atom, watch } from "ilha";

import type { Props } from "./checkout.server.ts";

// Page chrome in StyleX (stack, product row); surfaces and callouts are
// coatx recipes.
const styles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  body: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  fieldset: {
    borderStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    marginBlock: 0,
    marginInline: 0,
    minWidth: 0,
    paddingBlock: 0,
    paddingInline: 0,
  },
  productRow: {
    alignItems: "baseline",
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    display: "flex",
    gap: "0.75rem",
    justifyContent: "space-between",
    paddingBottom: "0.75rem",
  },
  productName: {
    fontWeight: 500,
  },
  productPrice: {
    fontSize: "1.125rem",
    fontWeight: 600,
  },
});

export default function Checkout({ product, notice }: Props) {
  const buy = useForm("/checkout" as string, {});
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
      <section aria-labelledby="checkout-heading" class={card()}>
        <div class={cardHeader()}>
          <h1 id="checkout-heading" class={cardTitle()}>
            Checkout
          </h1>
          <p class={cardDescription()}>
            Pay on Stripe's hosted page — your card never touches this app.
          </p>
        </div>
        <div class={cardContent()}>
          <div class={stylex.attrs(styles.body).class}>
            {notice === "paid" ? (
              <p role="status" class={alert({ variant: "success" })}>
                <span>Payment confirmed — check your email for the receipt.</span>
              </p>
            ) : null}
            {notice === "canceled" ? (
              <p role="status" class={alert({ variant: "warning" })}>
                <span>Checkout was canceled — no charge was made.</span>
              </p>
            ) : null}
            <div class={stylex.attrs(styles.productRow).class}>
              <span class={stylex.attrs(styles.productName).class}>{product.name}</span>
              <span class={stylex.attrs(styles.productPrice).class}>{product.price}</span>
            </div>
            <Form form={buy}>
              <fieldset disabled={!mounted()} class={stylex.attrs(styles.fieldset).class}>
                {buy.error ? (
                  <p role="alert" class={alert({ variant: "destructive" })}>
                    <span>{buy.error.message}</span>
                  </p>
                ) : null}
                <button type="submit" disabled={buy.pending} class={button()}>
                  {buy.pending ? "Starting checkout…" : `Buy for ${product.price}`}
                </button>
              </fieldset>
            </Form>
            <p class={muted()}>
              Test mode: pay with card 4242 4242 4242 4242, any future date, any CVC.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
