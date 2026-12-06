// Page chrome in StyleX: the unplugin (`useCSSLayers: true` in
// `astro.config.mjs`) compiles this module into the shared `priority1..7`
// layers, so these rules order correctly against coatx's pre-compiled
// stylesheet. Dynamic values (the brand accent) stay out — they arrive as
// inline `themeStyle()` overrides from `Base.astro`. Keep this module
// static and side-effect free: the plugin must see plain `stylex.create`.
import * as stylex from "@stylexjs/stylex";
import { colors, fonts } from "coatx/tokens.stylex";

const SMALL = "@media (min-width: 40rem)";

export const styles = stylex.create({
  body: {
    backgroundColor: colors.background,
    color: colors.foreground,
    fontFamily: fonts.sans,
    minHeight: "100dvh",
    display: "flex",
    flexDirection: "column",
  },
  container: {
    marginInline: "auto",
    maxWidth: "42rem",
    paddingInline: "1rem",
    width: "100%",
  },
  header: {
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
  },
  headerRow: {
    alignItems: "center",
    display: "flex",
    gap: "0.25rem",
    justifyContent: "space-between",
    paddingBottom: "0.5rem",
    paddingTop: "0.5rem",
  },
  brand: {
    alignItems: "center",
    display: "inline-flex",
    gap: "0.5rem",
    fontSize: "1.125rem",
    fontWeight: 600,
    textDecoration: "none",
  },
  brandMark: {
    alignItems: "center",
    borderRadius: "0.5rem",
    display: "inline-flex",
    fontSize: "0.875rem",
    fontWeight: 700,
    height: "2.25rem",
    justifyContent: "center",
    width: "2.25rem",
  },
  actions: {
    alignItems: "center",
    display: "flex",
    gap: "0.25rem",
  },
  desktopNav: {
    display: "none",
    // Roomier screens get the links up top; phones get the menu below.
    [SMALL]: {
      display: "block",
    },
  },
  mobileNav: {
    paddingBottom: "0.5rem",
    [SMALL]: {
      display: "none",
    },
  },
  main: {
    flexGrow: 1,
    paddingBottom: "2rem",
    paddingTop: "2rem",
    [SMALL]: {
      paddingBottom: "3rem",
      paddingTop: "3rem",
    },
  },
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  hero: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    paddingBottom: "3rem",
    paddingTop: "3rem",
    textAlign: "center",
    [SMALL]: {
      paddingBottom: "4rem",
      paddingTop: "4rem",
    },
  },
  heroActions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
    justifyContent: "center",
    marginTop: "0.5rem",
  },
  footer: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    fontSize: "0.875rem",
    gap: "1rem",
    paddingBottom: "1.5rem",
    paddingTop: "1.5rem",
    textAlign: "center",
  },
  footerLinks: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem 1.25rem",
    justifyContent: "center",
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
});
// `.astro` frontmatter is never StyleX-transformed, so pages never resolve
// styles themselves: this record resolves once inside this compiled module
// and hands every page plain class strings. (Islands are normal `.tsx`
// modules — the unplugin transforms them, so they may call `stylex.props`
// directly.)
export const classes: { readonly [K in keyof typeof styles]: string } = {
  body: stylex.props(styles.body).className ?? "",
  container: stylex.props(styles.container).className ?? "",
  header: stylex.props(styles.header).className ?? "",
  headerRow: stylex.props(styles.headerRow).className ?? "",
  brand: stylex.props(styles.brand).className ?? "",
  brandMark: stylex.props(styles.brandMark).className ?? "",
  actions: stylex.props(styles.actions).className ?? "",
  desktopNav: stylex.props(styles.desktopNav).className ?? "",
  mobileNav: stylex.props(styles.mobileNav).className ?? "",
  main: stylex.props(styles.main).className ?? "",
  stack: stylex.props(styles.stack).className ?? "",
  hero: stylex.props(styles.hero).className ?? "",
  heroActions: stylex.props(styles.heroActions).className ?? "",
  footer: stylex.props(styles.footer).className ?? "",
  footerLinks: stylex.props(styles.footerLinks).className ?? "",
};
