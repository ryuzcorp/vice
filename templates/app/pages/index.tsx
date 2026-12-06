// The home page: a polished branded landing for the app as it stands. It
// shows the brand mark, name, and description, plus a neutral "nothing
// here yet" state that looks fine to a real end user who opens the link
// before the app is built. No demo feature, no fake data, and no notes
// aimed at agents or developers — those live in AGENTS.md.
import { Link } from "@ilha/void";
import * as stylex from "@stylexjs/stylex";
import { button } from "coatx/button";
import { card, cardDescription, cardHeader, cardTitle } from "coatx/card";
import { colors } from "coatx/tokens.stylex";

import { BrandMark } from "./layout.tsx";
import { appBrand } from "./_brand.ts";

// Page chrome in StyleX (stack, hero rhythm, title type); surfaces are coatx.
const styles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.75rem",
    paddingBlock: "2.5rem",
    paddingInline: "1.5rem",
    textAlign: "center",
  },
  title: {
    margin: 0,
    fontSize: "1.875rem",
    lineHeight: 1.2,
    fontWeight: 700,
    letterSpacing: "-0.02em",
    textWrap: "balance",
    color: colors.foreground,
  },
});

export default function Home() {
  return (
    <div class={stylex.attrs(styles.stack).class}>
      <section aria-labelledby="home-title" class={card()}>
        <div class={stylex.attrs(styles.hero).class}>
          <BrandMark />
          <h1 id="home-title" class={stylex.attrs(styles.title).class}>
            {appBrand.name}
          </h1>
          <p class={cardDescription()}>{appBrand.description}</p>
          <Link href="/settings" class={button({ variant: "outline" })}>
            Open settings
          </Link>
        </div>
      </section>
      <section aria-label="Coming soon" class={card()}>
        <div class={cardHeader()}>
          <h2 class={cardTitle()}>
            <span role="status">Nothing here yet</span>
          </h2>
          <p class={cardDescription()}>
            This app is just getting started — check back soon to see what it becomes.
          </p>
        </div>
      </section>
    </div>
  );
}
