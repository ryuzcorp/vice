import * as stylex from "@stylexjs/stylex";

/** Extra classes appended to a recipe's own classes. */
export interface CoatxExtraOptions {
  class?: string;
}

export type StyleArg = stylex.StyleXStyles | false | null | undefined;

/**
 * Compile-free StyleX class composer: resolves compiled StyleX style objects
 * (later entries win per property) into one class string, then appends
 * `extra.class`. Every framework takes the result as its class attribute.
 */
export const cx = (
  styles: readonly StyleArg[],
  extra?: CoatxExtraOptions
): string => {
  const resolved = stylex.attrs(...styles).class;

  if (!extra?.class) {
    return resolved ?? "";
  }

  return resolved ? `${resolved} ${extra.class}` : extra.class;
};
