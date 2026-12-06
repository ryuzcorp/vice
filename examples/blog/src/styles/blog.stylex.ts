// Blog example layout: the index stack/grid and the article shell. Compiled
// by `@stylexjs/unplugin` (`useLayers: true`); pages use the resolved
// `blogClasses` strings — `.astro` frontmatter is never StyleX-transformed.
import * as stylex from "@stylexjs/stylex";

const SMALL = "@media (min-width: 40rem)";

export const blogStyles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  grid: {
    display: "grid",
    gap: "1rem",
    gridTemplateColumns: "1fr",
    listStyle: "none",
    margin: 0,
    padding: 0,
    [SMALL]: {
      gridTemplateColumns: "1fr 1fr",
    },
  },
  cardLink: {
    color: "inherit",
    display: "block",
    height: "100%",
    textDecoration: "none",
  },
  cardBody: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  readMore: {
    marginTop: "auto",
  },
  article: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
});

// `.astro` frontmatter is never StyleX-transformed, so pages never resolve
// styles themselves: this record resolves once inside this compiled module
// and hands every page plain class strings.
export const blogClasses: { readonly [K in keyof typeof blogStyles]: string } = {
  stack: stylex.props(blogStyles.stack).className ?? "",
  header: stylex.props(blogStyles.header).className ?? "",
  grid: stylex.props(blogStyles.grid).className ?? "",
  cardLink: stylex.props(blogStyles.cardLink).className ?? "",
  cardBody: stylex.props(blogStyles.cardBody).className ?? "",
  readMore: stylex.props(blogStyles.readMore).className ?? "",
  article: stylex.props(blogStyles.article).className ?? "",
};
