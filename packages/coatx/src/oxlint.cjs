"use strict";

/**
 * coatx oxlint plugin (`coatx/oxlint`).
 *
 * Opt-in style rules for the VICE stack. coatx itself stays framework-neutral
 * and Tailwind-compatible: none of these rules run unless a consumer enables
 * them via `jsPlugins: ["coatx/oxlint"]`.
 *
 * Rules:
 * - `no-utility-classes` — Tailwind-style utility tokens in class attributes
 *   and in the `class` option of coatx recipe calls.
 * - `no-hardcoded-color` — literal colours in JSX `style` values and in
 *   `stylex.create` values.
 * - `no-unstyled-control` — native button/input/select/textarea without a
 *   `class`.
 * - `no-other-ui-kit` — imports of React, Tailwind, Radix/MUI/Chakra and
 *   friends, CSS-in-JS, and other headless kits.
 *
 * Shape mirrors `ilha/oxlint`: `module.exports = { meta: { name }, rules }`
 * where each rule is `{ create(context), meta: { docs, messages, schema,
 * type } }`. No runtime dependencies.
 */

const DOCS = "https://ryuzcorp.com/coatx/lint";

const see = (rule) => `See ${DOCS}#${rule}`;

const tagOf = (value) => Object.prototype.toString.call(value);

const isString = (value) => tagOf(value) === "[object String]";

/** The `type` of an ESTree node, or undefined for leaves and nullish input. */
const nodeType = (node) => {
  const type = node === null || node === undefined ? undefined : node.type;

  return isString(type) ? type : undefined;
};

/** The string payload of a node (`Literal` values), or null otherwise. */
const stringValue = (node) => {
  const value = node === null || node === undefined ? undefined : node.value;

  return isString(value) ? value : null;
};

const isNode = (node) => nodeType(node) !== undefined;

const isStringLiteral = (node) =>
  nodeType(node) === "Literal" && stringValue(node) !== null;

// ---------------------------------------------------------------------------
// no-utility-classes
// ---------------------------------------------------------------------------

const KNOWN_VARIANTS = new Set([
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "dark",
  "hover",
  "focus",
  "focus-visible",
  "focus-within",
  "active",
  "visited",
  "target",
  "disabled",
  "enabled",
  "checked",
  "indeterminate",
  "open",
  "closed",
  "selected",
  "highlighted",
  "pressed",
  "expanded",
  "current",
  "invalid",
  "valid",
  "required",
  "optional",
  "read-only",
  "empty",
  "first",
  "last",
  "only",
  "odd",
  "even",
  "first-of-type",
  "last-of-type",
  "first-letter",
  "first-line",
  "before",
  "after",
  "marker",
  "selection",
  "file",
  "placeholder",
  "backdrop",
  "motion-safe",
  "motion-reduce",
  "contrast-more",
  "contrast-less",
  "forced-colors",
  "print",
  "rtl",
  "ltr",
  "portrait",
  "landscape",
  "inert",
  "starting",
  "*",
]);

/** Variant families that always carry a suffix (`data-active`, `group-hover`). */
const VARIANT_FAMILY =
  /^(?:aria|data|group|peer|has|not|supports|slot|min|max)-/u;

const isVariantSegment = (segment) =>
  KNOWN_VARIANTS.has(segment) ||
  /^\[.+\]$/u.test(segment) ||
  VARIANT_FAMILY.test(segment);

const NUM = String.raw`\d+(?:\.\d+)?`;

// Tailwind palette roots. Semantic shadcn words (`muted`, `card`,
// `destructive`, …) are deliberately absent: `text-muted` is a plausible app
// class name, while `text-muted-foreground` is unmistakable.
const PALETTE = String.raw`red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|grey|zinc|neutral|stone`;
const MONO = String.raw`black|white|transparent|current|inherit`;
const SEM_FG = String.raw`(?:primary|secondary|muted|accent|destructive|card|popover|background|foreground)-foreground`;
const KNOWN_COLOR = String.raw`(?:${PALETTE}(?:-${NUM})?|${MONO}|${SEM_FG}|\[.+\]|\(.+\))`;
const SIZE_VALUE = String.raw`(?:auto|full|min|max|fit|px|${NUM}(?:px|r?em|%|vh|vw|vi|vb)?|${NUM}\s*/\s*${NUM}|\[.+\]|\(.+\))`;
const CONTAINER_VALUE = String.raw`(?:xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|prose|screen-[a-z]+)`;

// Expand the NUM placeholder (RegExp literals cannot interpolate).
const expand = (patterns) =>
  patterns.map((pattern) =>
    pattern instanceof RegExp
      ? new RegExp(
          pattern.source.replaceAll("NUM", NUM),
          pattern.flags.includes("u") ? pattern.flags : `${pattern.flags}u`
        )
      : pattern
  );

// Strong tokens are unmistakable utilities: they always report.
const STRONG_PATTERNS = expand([
  // Spacing: mt-2, px-4, m-auto, gap-2.
  /^(?:m|p)(?:[trblxyse])?-(?:auto|px|NUM)$/u,
  /^(?:space-[xy]|gap(?:-[xy])?)-(?:px|NUM|\[.+\])$/u,
  // Sizing: w-4, w-full, w-[320px], max-w-md. Bare `screen` needs a
  // breakpoint suffix, so `max-w-screen` never matches.
  new RegExp(`^(?:w|h)-(?:${SIZE_VALUE}|screen)$`, "u"),
  new RegExp(`^size-(?:${SIZE_VALUE})$`, "u"),
  new RegExp(`^(?:min-w|max-w)-(?:${SIZE_VALUE}|${CONTAINER_VALUE})$`, "u"),
  new RegExp(`^(?:min-h|max-h)-(?:${SIZE_VALUE}|screen)$`, "u"),
  // Stacking and offsets: z-10, order-2, top-0.
  new RegExp(
    `^(?:z-(?:auto|${NUM}|\\[.+\\])|order-(?:first|last|none|${NUM})|(?:top|right|bottom|left|inset|inset-x|inset-y|start|end)-(?:auto|full|px|${NUM}|${NUM}\\s*/\\s*${NUM}|\\[.+\\]|\\(.+\\)))$`,
    "u"
  ),
  // Flex/grid structure (`flex`/`grid` bare are weak — see below).
  /^(?:basis-(?:auto|full|NUM|NUM\s*\/\s*NUM|\[.+\]|\(.+\))|col-span-(?:NUM|full)|(?:col|row)-(?:start|end)-(?:auto|NUM|full)|grid-(?:cols|rows)-(?:NUM|none|subgrid|\[.+\])|grid-flow-(?:row|col|dense|row-dense|col-dense)|auto-(?:cols|rows)-(?:auto|min|max|fr|\[.+\]))$/u,
  /^(?:flex-(?:row|row-reverse|col|col-reverse|wrap|wrap-reverse|nowrap|1|auto|initial|none)|grow-0|shrink-0)$/u,
  /^(?:items-(?:start|end|center|baseline|stretch)|justify-(?:normal|start|end|center|between|around|evenly|stretch)|justify-items-(?:start|end|center|stretch)|justify-self-(?:auto|start|end|center|stretch)|self-(?:auto|start|end|center|stretch|baseline)|place-content-(?:normal|center|start|end|between|around|evenly|baseline|stretch)|place-items-(?:start|end|center|baseline|stretch)|place-self-(?:auto|start|end|center|stretch))$/u,
  // Typography: text-sm, font-bold, text-red-500, text-muted-foreground.
  new RegExp(
    `^text-(?:xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl|left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip|${KNOWN_COLOR})$`,
    "u"
  ),
  /^(?:font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black|\[.+\]|\(.+\))|leading-(?:none|tight|snug|normal|relaxed|loose|NUM|\[.+\]|\(.+\))|tracking-(?:tighter|tight|normal|wide|wider|widest|\[.+\]))$/u,
  /^(?:align-(?:baseline|top|middle|bottom|text-top|text-bottom|sub|super)|whitespace-(?:normal|nowrap|pre|pre-line|pre-wrap|break-spaces)|break-(?:normal|words|all|keep))$/u,
  // Backgrounds: bg-cover, bg-red-500, bg-linear-to-r.
  new RegExp(
    `^(?:bg-(?:cover|contain|auto|fixed|local|scroll|repeat|no-repeat|repeat-x|repeat-y|repeat-round|repeat-space|bottom|center|top|left|right|${KNOWN_COLOR})|bg-(?:linear|radial|conic)-.+)$`,
    "u"
  ),
  // Gradients with known colours: from-red-500.
  new RegExp(`^(?:from|via|to)-${KNOWN_COLOR}$`, "u"),
  // Borders: border-2, border-collapse, border-red-500.
  new RegExp(
    `^(?:border(?:-[trblxyse])?-(?:${NUM}|\\[.+\\]|\\(.+\\))|border-(?:collapse|separate|solid|dashed|dotted|double|hidden|none)|border(?:-[trblxyse])?-${KNOWN_COLOR})$`,
    "u"
  ),
  // Shape with known sizes: rounded-lg, rounded-t-md.
  /^(?:rounded-(?:none|xs|sm|md|lg|xl|2xl|3xl|full|t|r|b|l|s|e|ss|se|es|ee|tl|tr|bl|br|start|end|top|right|bottom|left|\[.+\])(?:-(?:none|xs|sm|md|lg|xl|2xl|3xl|full|\[.+\]))?)$/u,
  // Shadow/ring/outline with known values: shadow-md, ring-2, outline-none.
  new RegExp(
    `^(?:shadow-(?:xs|sm|md|lg|xl|2xl|inner|none|\\[.+\\])|ring-(?:${NUM}|inset)|ring-${KNOWN_COLOR}|ring-offset-(?:${NUM}|${KNOWN_COLOR})|outline-(?:none|0|1|2|4|8)|outline-${KNOWN_COLOR}|outline-offset-(?:${NUM}|\\[.+\\]))$`,
    "u"
  ),
  // Effects and motion: opacity-50, animate-spin, transition-all.
  /^(?:opacity-NUM|scale(?:-[xy])?-NUM|rotate-NUM|translate-[xy]-(?:auto|full|px|NUM|NUM\s*\/\s*NUM|\[.+\]|\(.+\))|skew-[xy]-NUM|transform-(?:gpu|cpu|none)|transition-(?:all|colors|opacity|shadow|transform|none|discrete)|duration-NUM|delay-NUM|ease-(?:linear|in|out|in-out|\[.+\])|animate-(?:spin|ping|pulse|bounce|none|\[.+\]))$/u,
  // Interactivity: cursor-pointer, resize-x, snap-start, scroll-mt-4.
  /^(?:cursor-(?:auto|default|pointer|wait|text|move|help|not-allowed|none|context-menu|progress|cell|crosshair|vertical-text|alias|copy|no-drop|grab|grabbing|all-scroll|col-resize|row-resize|n-resize|e-resize|s-resize|w-resize|ne-resize|nw-resize|se-resize|sw-resize|ew-resize|ns-resize|nesw-resize|nwse-resize|zoom-in|zoom-out)|pointer-events-(?:none|auto)|select-(?:none|text|all|auto)|resize-(?:x|y|none)|overflow(?:-[xy])?-(?:auto|hidden|clip|visible|scroll)|overscroll(?:-[xy])?-(?:auto|contain|none)|scroll-(?:m|p)(?:[trblxy])?-.+|scroll-(?:smooth|auto)|snap-(?:start|end|center|align-none|normal|always|never|mandatory|proximity|x|y|both)|touch-(?:auto|none|pan-x|pan-y|pinch-zoom|manipulation))$/u,
  // Layout primitives: aspect-video, float-left, columns-2, list-disc.
  /^(?:aspect-(?:square|video|auto|\[.+\])|float-(?:left|right|none|start|end)|clear-(?:left|right|both|none|start|end)|columns-(?:NUM|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|auto)|table-(?:auto|fixed)|caption-(?:top|bottom)|list-(?:inside|outside|disc|decimal|none|\[.+\])|appearance-none|box-(?:border|content))$/u,
  // Detail: underline-offset-4, decoration-wavy, forced-color-adjust-*.
  new RegExp(
    `^(?:underline-offset-(?:${NUM}|\\[.+\\])|decoration-(?:solid|double|dotted|dashed|wavy|${KNOWN_COLOR})|forced-color-adjust-(?:auto|none))$`,
    "u"
  ),
  // Filters with known values: blur-md, saturate-50, backdrop-blur-md.
  new RegExp(
    `^(?:blur-(?:xs|sm|md|lg|xl|2xl|3xl|none|\\[.+\\])|saturate-${NUM}|brightness-${NUM}|contrast-${NUM}|hue-rotate-(?:${NUM}|\\[.+\\])|drop-shadow-(?:xs|sm|md|lg|xl|2xl|none|\\[.+\\])|backdrop-(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia)-(?:xs|sm|md|lg|xl|2xl|3xl|${NUM}|none|\\[.+\\])|will-change-(?:auto|scroll|contents|transform))$`,
    "u"
  ),
  // Paint with known colours: fill-red-500, accent-current.
  new RegExp(
    `^(?:fill-(?:none|current|${KNOWN_COLOR})|stroke-(?:none|current|${NUM}|${KNOWN_COLOR})|accent-(?:current|${KNOWN_COLOR})|caret-${KNOWN_COLOR}|divide-${KNOWN_COLOR}|placeholder-${KNOWN_COLOR})$`,
    "u"
  ),
  /^(?:sr-only|not-sr-only)$/u,
  // Arbitrary values: w-[320px], bg-[#fff], grid-cols-[1fr_auto].
  /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*-\[.+\]$/u,
]);

// Weak tokens are plausible app class names (`block`, `text-muted`,
// `content-header`, `object-cover`). They report only next to a strong token
// in the same class value, or under a variant prefix (`md:block`).
const WEAK_PATTERNS = expand([
  /^(?:flex|inline-flex|grid|inline-grid|block|inline-block|inline|contents|flow-root|list-item|hidden|static|fixed|absolute|relative|sticky|visible|invisible|collapse|truncate|isolate)$/u,
  /^(?:uppercase|lowercase|capitalize|normal-case|italic|not-italic|underline|overline|line-through|no-underline)$/u,
  /^(?:border|rounded|shadow|ring|outline|transition|blur|resize|filter|grayscale|invert|sepia|drop-shadow|grow|shrink)$/u,
  // Open families with an arbitrary word: text-muted, bg-image, to-top.
  /^(?:text|bg|from|via|to|border|accent|fill|stroke|shadow|ring|ring-offset|outline|divide|placeholder|decoration|caret|content|object|backdrop)-.+$/u,
]);

/**
 * Strip variant prefixes (`md:hover:`) and modifiers (`-mt-2`, `flex!`).
 * Returns the utility core plus whether a variant prefix was present (which
 * promotes weak tokens: `md:block` reports, bare `block` does not).
 */
const coreOfToken = (token) => {
  let core = token.replace(/^!/u, "").replace(/!$/u, "");

  if (core.startsWith("-")) {
    core = core.slice(1);
  }

  if (!core.includes(":")) {
    return { core, variant: false };
  }

  const segments = core.split(":");
  const head = segments.slice(0, -1);

  if (!head.every(isVariantSegment)) {
    return null;
  }

  return { core: segments.at(-1) ?? "", variant: true };
};

const matchesAny = (patterns, value) => patterns.some((re) => re.test(value));

const strengthOf = (core) => {
  if (core === "") {
    return null;
  }

  if (matchesAny(STRONG_PATTERNS, core)) {
    return "strong";
  }

  // Opacity modifiers (`bg-black/50`): strip the suffix and re-test, so
  // fractional sizes (`w-1/2`) still match on their own first.
  if (core.includes("/")) {
    const stripped = core.replace(/\/[^/]+$/u, "");

    if (matchesAny(STRONG_PATTERNS, stripped)) {
      return "strong";
    }

    if (matchesAny(WEAK_PATTERNS, stripped)) {
      return "weak";
    }
  }

  if (matchesAny(WEAK_PATTERNS, core)) {
    return "weak";
  }

  return null;
};

const gatherTokens = (pieces) => {
  const found = [];

  for (const { text } of pieces) {
    for (const token of splitTokens(text)) {
      const parsed = coreOfToken(token);

      if (!parsed) {
        continue;
      }

      const strength = strengthOf(parsed.core);

      if (strength) {
        found.push({ token, strength, variant: parsed.variant });
      }
    }
  }

  return found;
};

const splitTokens = (value) => value.split(/\s+/u).filter(Boolean);

const isCoatxSource = (source) =>
  source === "coatx" || source.startsWith("coatx/");

/**
 * Token-definition calls (`themeVars`, `themeStyle`, `createTheme`) carry
 * literal colours by design — the sanctioned way to set tokens. String
 * scanning inside style expressions must not descend into them.
 */
const TOKEN_FNS = new Set(["themeVars", "themeStyle", "createTheme"]);

const isTokenFnCall = (node) => {
  if (node?.type !== "CallExpression") {
    return false;
  }

  const { callee } = node;

  if (callee.type === "Identifier") {
    return TOKEN_FNS.has(callee.name);
  }

  return (
    callee.type === "MemberExpression" &&
    !callee.computed &&
    callee.property.type === "Identifier" &&
    TOKEN_FNS.has(callee.property.name)
  );
};

/** Like eachStringIn, but never descends into token-definition calls. */
const eachStyleStringIn = (root, visit) => {
  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();

    if (!isNode(node) || isTokenFnCall(node)) {
      continue;
    }

    if (isStringLiteral(node)) {
      visit(node.value, node);
    } else if (node.type === "TemplateLiteral") {
      for (const quasi of node.quasis) {
        visit(quasi.value.cooked ?? "", quasi);
      }
    }

    for (const key of Object.keys(node)) {
      if (key === "parent") {
        continue;
      }

      const child = node[key];

      if (Array.isArray(child)) {
        for (let i = child.length - 1; i >= 0; i -= 1) {
          stack.push(child[i]);
        }
      } else if (isNode(child)) {
        stack.push(child);
      }
    }
  }
};

const noUtilityClasses = {
  create(context) {
    const coatxNames = new Set();
    const coatxNamespaces = new Set();

    /**
     * One report per class value. Strong tokens always report; weak tokens
     * (plausible app names) report only next to a strong token in the same
     * value, or under a variant prefix.
     */
    const reportValue = (found, node) => {
      const strong = found.filter((item) => item.strength === "strong");

      const flagged = found.filter(
        (item) =>
          item.strength === "strong" || item.variant || strong.length > 0
      );

      if (flagged.length === 0) {
        return;
      }

      const names = [...new Set(flagged.map((item) => item.token))].join(", ");

      context.report({
        data: { names },
        messageId: flagged.length > 1 ? "utilities" : "utility",
        node,
      });
    };

    /** Recipe calls carry their own `class:` check (see checkRecipeCall). */
    const isTrackedRecipeCall = (node) => {
      if (node?.type !== "CallExpression") {
        return false;
      }

      const { callee } = node;

      if (callee.type === "Identifier") {
        return coatxNames.has(callee.name);
      }

      return (
        callee.type === "MemberExpression" &&
        !callee.computed &&
        callee.object.type === "Identifier" &&
        coatxNamespaces.has(callee.object.name)
      );
    };

    /**
     * Like eachStringIn, but never descends into tracked recipe calls, and
     * visits children in source order (stack items are pushed reversed so
     * the joined report lists tokens left to right).
     */
    const eachClassStringIn = (root, visit) => {
      const stack = [root];

      while (stack.length > 0) {
        const node = stack.pop();

        if (!isNode(node) || isTrackedRecipeCall(node)) {
          continue;
        }

        if (isStringLiteral(node)) {
          visit(node.value, node);
        } else if (node.type === "TemplateLiteral") {
          for (const quasi of node.quasis) {
            visit(quasi.value.cooked ?? "", quasi);
          }
        }

        const keys = Object.keys(node).filter((key) => key !== "parent");

        for (let i = keys.length - 1; i >= 0; i -= 1) {
          const child = node[keys[i]];

          if (Array.isArray(child)) {
            for (let j = child.length - 1; j >= 0; j -= 1) {
              stack.push(child[j]);
            }
          } else if (isNode(child)) {
            stack.push(child);
          }
        }
      }
    };

    const checkClassValue = (value) => {
      if (!value) {
        return;
      }

      if (isStringLiteral(value)) {
        reportValue(gatherTokens([{ text: stringValue(value) ?? "" }]), value);
      } else if (value.type === "JSXExpressionContainer") {
        const pieces = [];

        eachClassStringIn(value.expression, (text) => {
          pieces.push({ text });
        });
        reportValue(gatherTokens(pieces), value);
      }
    };

    /** Check the `class` option of every object argument (recipe or `cx`). */
    const checkRecipeCall = (node) => {
      for (const arg of node.arguments) {
        if (arg?.type !== "ObjectExpression") {
          continue;
        }

        for (const prop of arg.properties) {
          if (
            prop.type !== "Property" ||
            prop.computed ||
            (prop.key.type !== "Identifier" && !isStringLiteral(prop.key))
          ) {
            continue;
          }

          const key =
            prop.key.type === "Identifier" ? prop.key.name : prop.key.value;

          if (key !== "class") {
            continue;
          }

          if (isStringLiteral(prop.value)) {
            reportValue(
              gatherTokens([{ text: stringValue(prop.value) ?? "" }]),
              prop.value
            );
          } else {
            const pieces = [];

            eachClassStringIn(prop.value, (text) => {
              pieces.push({ text });
            });
            reportValue(gatherTokens(pieces), prop.value);
          }
        }
      }
    };

    return {
      ImportDeclaration(node) {
        if (!isCoatxSource(node.source.value)) {
          return;
        }

        for (const specifier of node.specifiers) {
          if (specifier.type === "ImportSpecifier") {
            coatxNames.add(specifier.local.name);
          } else if (
            specifier.type === "ImportNamespaceSpecifier" ||
            specifier.type === "ImportDefaultSpecifier"
          ) {
            coatxNamespaces.add(specifier.local.name);
          }
        }
      },
      JSXAttribute(node) {
        if (
          node.name.type !== "JSXIdentifier" ||
          (node.name.name !== "class" && node.name.name !== "className")
        ) {
          return;
        }

        checkClassValue(node.value);
      },
      CallExpression(node) {
        if (isTrackedRecipeCall(node)) {
          checkRecipeCall(node);
        }
      },
    };
  },
  meta: {
    docs: {
      description:
        "No Tailwind-style utility classes in class attributes or coatx recipe `class` options",
      url: `${DOCS}#no-utility-classes`,
    },
    messages: {
      utility: `Class "{{names}}" looks like a Tailwind utility, which has no styles behind it in a coatx app (coatx ships its own pre-compiled CSS). Fix: move layout into stylex.create and style surfaces with a coatx recipe such as button() from "coatx/button" (stateful widgets come from "@ilha/ui-sdk/*" parts). ${see("no-utility-classes")}`,
      utilities: `Classes "{{names}}" look like Tailwind utilities, which have no styles behind them in a coatx app (coatx ships its own pre-compiled CSS). Fix: move layout into stylex.create and style surfaces with a coatx recipe such as button() from "coatx/button" (stateful widgets come from "@ilha/ui-sdk/*" parts). ${see("no-utility-classes")}`,
    },
    schema: [],
    type: "problem",
  },
};

// ---------------------------------------------------------------------------
// no-hardcoded-color
// ---------------------------------------------------------------------------

/** CSS named colours minus the allowed pass-throughs and system colours. */
const NAMED_COLORS = new Set(
  "aliceblue,antiquewhite,aqua,aquamarine,azure,beige,bisque,black,blanchedalmond,blue,blueviolet,brown,burlywood,cadetblue,chartreuse,chocolate,coral,cornflowerblue,cornsilk,crimson,cyan,darkblue,darkcyan,darkgoldenrod,darkgray,darkgreen,darkgrey,darkkhaki,darkmagenta,darkolivegreen,darkorange,darkorchid,darkred,darksalmon,darkseagreen,darkslateblue,darkslategray,darkslategrey,darkturquoise,darkviolet,deeppink,deepskyblue,dimgray,dimgrey,dodgerblue,firebrick,floralwhite,forestgreen,fuchsia,gainsboro,ghostwhite,gold,goldenrod,gray,green,greenyellow,grey,honeydew,hotpink,indianred,indigo,ivory,khaki,lavender,lavenderblush,lawngreen,lemonchiffon,lightblue,lightcoral,lightcyan,lightgoldenrodyellow,lightgray,lightgreen,lightgrey,lightpink,lightsalmon,lightseagreen,lightskyblue,lightslategray,lightslategrey,lightsteelblue,lightyellow,lime,limegreen,linen,magenta,maroon,mediumaquamarine,mediumblue,mediumorchid,mediumpurple,mediumseagreen,mediumslateblue,mediumspringgreen,mediumturquoise,mediumvioletred,midnightblue,mintcream,mistyrose,moccasin,navajowhite,navy,oldlace,olive,olivedrab,orange,orangered,orchid,palegoldenrod,palegreen,paleturquoise,palevioletred,papayawhip,peachpuff,peru,pink,plum,powderblue,purple,rebeccapurple,red,rosybrown,royalblue,saddlebrown,salmon,sandybrown,seagreen,seashell,sienna,silver,skyblue,slateblue,slategray,slategrey,snow,springgreen,steelblue,tan,teal,thistle,tomato,turquoise,violet,wheat,white,whitesmoke,yellow,yellowgreen".split(
    ","
  )
);

const ALLOWED_COLOR_WORDS = new Set([
  "transparent",
  "currentcolor",
  "inherit",
  "initial",
  "unset",
  "none",
]);

const HEX_RE =
  /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![0-9a-fA-F])/u;

const COLOR_FN_RE =
  /\b(?:rgba?|hsla?|hwb|lab|lch|oklch|oklab|color)\s*\([^()]*\)/iu;

/**
 * Properties whose values may carry a colour (Main's list). Anything else —
 * `gridArea`, `fontFamily`, `animationName`, layout, typography — is never a
 * colour, no matter what the string looks like. Custom properties may hold
 * anything, so they only match hex/functions, never bare colour words.
 */
const COLOR_KEYS = new Set([
  "color",
  "background",
  "backgroundColor",
  "backgroundImage",
  "boxShadow",
  "textShadow",
  "fill",
  "stroke",
  "caretColor",
  "accentColor",
  "scrollbarColor",
  "filter",
]);

const COLOR_PREFIXES = ["border", "outline", "textDecoration", "columnRule"];

const camelProp = (prop) =>
  prop
    .split("-")
    .map((part, index) =>
      index === 0 ? part : part.slice(0, 1).toUpperCase() + part.slice(1)
    )
    .join("");

/** "full" (hex/functions/named), "hex" (custom properties), or null. */
const colorBearing = (key) => {
  if (key === null) {
    return null;
  }

  if (key.startsWith("--")) {
    return "hex";
  }

  const camel = key.includes("-") ? camelProp(key.toLowerCase()) : key;

  if (COLOR_KEYS.has(camel)) {
    return "full";
  }

  return COLOR_PREFIXES.some((prefix) => camel.startsWith(prefix))
    ? "full"
    : null;
};

/** Nested style rules (`:hover`, `@media`) versus plain values. */
const isSelectorKey = (key) =>
  key !== null &&
  (key.startsWith(":") ||
    key.startsWith("@") ||
    key.startsWith("[") ||
    key.startsWith("&") ||
    key.startsWith(">") ||
    key.startsWith("+") ||
    key.startsWith("~") ||
    key.startsWith("*"));

const HEX_G_RE = new RegExp(HEX_RE.source, "gu");
const COLOR_FN_G_RE = new RegExp(COLOR_FN_RE.source, "giu");

const namedColorWords = (text) =>
  text
    .split(/[\s,()/]+/u)
    .filter(
      (word) =>
        word !== "" &&
        !ALLOWED_COLOR_WORDS.has(word.toLowerCase()) &&
        NAMED_COLORS.has(word.toLowerCase())
    );

const noHardcodedColor = {
  create(context) {
    const stylexNamespaces = new Set(["stylex"]);
    const stylexCreators = new Set();

    const reportColor = (colour, node, messageId) => {
      context.report({ data: { name: colour }, messageId, node });
    };

    /**
     * Report every hardcoded colour in a string: hex and colour functions
     * always, named words only when the property may carry one. `var()`,
     * `url()` and `color-mix()` pass through untouched.
     */
    const checkColorString = (text, node, messageId, bearing) => {
      if (
        text.trim() === "" ||
        text.includes("var(") ||
        text.includes("url(") ||
        /color-mix\s*\(/iu.test(text)
      ) {
        return;
      }

      for (const match of text.matchAll(HEX_G_RE)) {
        reportColor(match[0], node, messageId);
      }

      for (const match of text.matchAll(COLOR_FN_G_RE)) {
        reportColor(match[0], node, messageId);
      }

      if (bearing === "full") {
        for (const word of namedColorWords(text)) {
          reportColor(word, node, messageId);
        }
      }
    };

    const checkColorValue = (value, node, messageId, bearing) => {
      if (isStringLiteral(value)) {
        checkColorString(stringValue(value) ?? "", node, messageId, bearing);
      } else if (value?.type === "TemplateLiteral") {
        for (const quasi of value.quasis) {
          checkColorString(quasi.value.cooked ?? "", quasi, messageId, bearing);
        }
      }
    };

    /**
     * Check the leaves of a conditional value (`{ default: "red" }`): keys
     * are conditions, so every string leaf inherits the property's bearing.
     */
    const checkValueLeaves = (node, messageId, bearing) => {
      const stack = [node];

      while (stack.length > 0) {
        const current = stack.pop();

        if (!isNode(current)) {
          continue;
        }

        if (isStringLiteral(current) || current.type === "TemplateLiteral") {
          checkColorValue(current, current, messageId, bearing);
        } else if (current.type === "ObjectExpression") {
          for (const prop of current.properties) {
            if (prop.type === "Property") {
              stack.push(prop.value);
            }
          }
        } else if (current.type === "ArrayExpression") {
          for (const element of current.elements) {
            stack.push(element);
          }
        }
      }
    };

    /** Check one colour-bearing property value (plain, conditional, fallback). */
    const checkBearingValue = (value, prop, messageId, bearing) => {
      if (value?.type === "ObjectExpression") {
        checkValueLeaves(value, messageId, bearing);
      } else if (value?.type === "ArrayExpression") {
        for (const element of value.elements) {
          if (element?.type === "ObjectExpression") {
            checkStyleDeclarations(element, messageId, false);
          } else if (element !== null && element !== undefined) {
            checkColorValue(element, element, messageId, bearing);
          }
        }
      } else {
        checkColorValue(value, value ?? prop, messageId, bearing);
      }
    };

    /**
     * Walk style declarations. Colour-bearing properties check their values;
     * anything else (`gridArea`, `fontFamily`, …) is skipped outright, even
     * when nested inside its conditions. Nested rules (`:hover`, `@media`)
     * recurse as declarations.
     */
    const checkStyleDeclarations = (node, messageId, isTop) => {
      for (const prop of node.properties) {
        if (prop.type === "SpreadElement") {
          continue;
        }

        if (prop.type !== "Property") {
          continue;
        }

        let key = null;

        if (prop.key.type === "Identifier" && !prop.computed) {
          key = prop.key.name;
        } else if (isStringLiteral(prop.key)) {
          key = stringValue(prop.key);
        }

        const { value } = prop;

        if (isTop || isSelectorKey(key)) {
          if (value?.type === "ObjectExpression") {
            checkStyleDeclarations(value, messageId, false);
          }

          continue;
        }

        const bearing = colorBearing(key);

        if (bearing === null) {
          continue;
        }

        checkBearingValue(value, prop, messageId, bearing);
      }
    };

    const isStylexCreate = (callee) => {
      if (
        callee.type === "MemberExpression" &&
        !callee.computed &&
        callee.property.type === "Identifier" &&
        callee.property.name === "create" &&
        callee.object.type === "Identifier"
      ) {
        return stylexNamespaces.has(callee.object.name);
      }

      return callee.type === "Identifier" && stylexCreators.has(callee.name);
    };

    return {
      ImportDeclaration(node) {
        if (node.source.value !== "@stylexjs/stylex") {
          return;
        }

        for (const specifier of node.specifiers) {
          if (
            specifier.type === "ImportNamespaceSpecifier" ||
            specifier.type === "ImportDefaultSpecifier"
          ) {
            stylexNamespaces.add(specifier.local.name);
          } else if (
            specifier.type === "ImportSpecifier" &&
            specifier.imported.type === "Identifier" &&
            specifier.imported.name === "create"
          ) {
            stylexCreators.add(specifier.local.name);
          }
        }
      },
      JSXAttribute(node) {
        if (node.name.type !== "JSXIdentifier" || node.name.name !== "style") {
          return;
        }

        const { value } = node;

        if (!value) {
          return;
        }

        if (isStringLiteral(value)) {
          // `style="color: red"` — split declarations and only inspect
          // colour-bearing properties (`grid-area` and `font-family` pass).
          for (const declaration of stringValue(value).split(";")) {
            const colon = declaration.indexOf(":");

            if (colon === -1) {
              checkColorString(declaration, value, "styleColor", null);
              continue;
            }

            const prop = declaration.slice(0, colon).trim();
            const bearing = colorBearing(prop);

            if (bearing !== null) {
              checkColorString(
                declaration.slice(colon + 1),
                value,
                "styleColor",
                bearing
              );
            }
          }
        } else if (value.type === "JSXExpressionContainer") {
          const { expression } = value;

          if (expression.type === "ObjectExpression") {
            checkStyleDeclarations(expression, "styleColor", false);
          } else if (
            expression.type === "TemplateLiteral" ||
            isStringLiteral(expression)
          ) {
            checkColorValue(expression, expression, "styleColor", "full");
          } else {
            // Property unknown (a helper call, a conditional): hex and
            // colour functions still report; bare words stay silent.
            eachStyleStringIn(expression, (text, strNode) => {
              if (text.includes(":")) {
                for (const declaration of text.split(";")) {
                  const colon = declaration.indexOf(":");

                  if (colon === -1) {
                    continue;
                  }

                  const prop = declaration.slice(0, colon).trim();
                  const bearing = colorBearing(prop);

                  if (bearing !== null) {
                    checkColorString(
                      declaration.slice(colon + 1),
                      strNode,
                      "styleColor",
                      bearing
                    );
                  }
                }
              } else {
                checkColorString(text, strNode, "styleColor", null);
              }
            });
          }
        }
      },
      CallExpression(node) {
        if (!isStylexCreate(node.callee)) {
          return;
        }

        for (const arg of node.arguments) {
          if (arg?.type === "ObjectExpression") {
            checkStyleDeclarations(arg, "stylexColor", true);
          }
        }
      },
    };
  },
  meta: {
    docs: {
      description:
        "No literal colours in JSX style values or stylex.create values — use coatx tokens",
      url: `${DOCS}#no-hardcoded-color`,
    },
    messages: {
      styleColor: `Hardcoded colour "{{name}}" in a JSX style attribute. Fix: move it into stylex.create with a token such as colors.primary or colors.mutedForeground from "coatx/tokens.stylex", or use var(--your-token). ${see("no-hardcoded-color")}`,
      stylexColor: `Hardcoded colour "{{name}}" in a stylex.create value (layout only). Fix: use a token such as colors.primary or colors.mutedForeground from "coatx/tokens.stylex" in stylex.create. ${see("no-hardcoded-color")}`,
    },
    schema: [],
    type: "problem",
  },
};

// ---------------------------------------------------------------------------
// no-unstyled-control
// ---------------------------------------------------------------------------

const NATIVE_CONTROLS = new Set(["button", "input", "select", "textarea"]);

const controlFix = (element, inputType) => {
  if (element === "button") {
    return 'pass button() from "coatx/button" (e.g. class={button({ variant: "outline" })})';
  }

  if (element === "textarea") {
    return 'pass textarea() from "coatx/textarea"';
  }

  if (element === "select") {
    return 'pass nativeSelect() from "coatx/native-select" (or Select from "@ilha/ui-sdk/select" with select() from "coatx/select" for a popover listbox)';
  }

  if (inputType === "checkbox") {
    return 'use Checkbox from "@ilha/ui-sdk/checkbox" with checkbox() from "coatx/checkbox" (plus CheckboxIndicator for the tick)';
  }

  if (inputType === "radio") {
    return 'use Radio and RadioGroup from "@ilha/ui-sdk/radio" with radio() from "coatx/radio"';
  }

  if (inputType === "range") {
    return 'use Slider from "@ilha/ui-sdk/slider" with slider() from "coatx/slider"';
  }

  if (
    inputType === "submit" ||
    inputType === "button" ||
    inputType === "reset"
  ) {
    return 'pass button() from "coatx/button"';
  }

  if (inputType === "switch") {
    return 'use Switch and SwitchThumb from "@ilha/ui-sdk/switch" with switchRoot() and switchThumb() from "coatx/switch"';
  }

  return 'pass input() from "coatx/input" (stateful widgets come from "@ilha/ui-sdk/*" with their coatx/* recipe)';
};

const noUnstyledControl = {
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (
          node.name.type !== "JSXIdentifier" ||
          !NATIVE_CONTROLS.has(node.name.name)
        ) {
          return;
        }

        const element = node.name.name;
        let hasClass = false;
        let hasSpread = false;
        let inputType = null;

        for (const attr of node.attributes) {
          if (attr.type === "JSXSpreadAttribute") {
            hasSpread = true;
            continue;
          }

          if (
            attr.type !== "JSXAttribute" ||
            attr.name.type !== "JSXIdentifier"
          ) {
            continue;
          }

          if (attr.name.name === "class" || attr.name.name === "className") {
            hasClass = true;
          }

          if (
            element === "input" &&
            attr.name.name === "type" &&
            isStringLiteral(attr.value)
          ) {
            inputType = attr.value.value;
          }
        }

        // Spreads may carry a class; hidden inputs are never styled.
        if (hasClass || hasSpread || inputType === "hidden") {
          return;
        }

        context.report({
          data: { element, fix: controlFix(element, inputType) },
          messageId: "control",
          node,
        });
      },
    };
  },
  meta: {
    docs: {
      description:
        "Native button/input/select/textarea must carry a class (a coatx recipe)",
      url: `${DOCS}#no-unstyled-control`,
    },
    messages: {
      control: `<{{element}}> has no class, so it renders with raw browser styles. Fix: {{fix}}. ${see("no-unstyled-control")}`,
    },
    schema: [],
    type: "problem",
  },
};

// ---------------------------------------------------------------------------
// no-other-ui-kit
// ---------------------------------------------------------------------------

const UI_KIT_FIXES = [
  {
    test: (source) => source === "react" || source.startsWith("react/"),
    fix: 'build the UI with ilha components styled by coatx recipes such as button() from "coatx/button"',
  },
  {
    test: (source) => source === "react-dom" || source.startsWith("react-dom/"),
    fix: 'render with ilha instead of react-dom (components styled by coatx recipes such as button() from "coatx/button")',
  },
  {
    test: (source) =>
      source === "tailwindcss" || source.startsWith("@tailwindcss/"),
    fix: "style with coatx recipes and stylex.create layout instead of Tailwind utilities",
  },
  {
    test: (source) =>
      source.startsWith("@radix-ui/") ||
      source.startsWith("@headlessui/") ||
      source === "ariakit" ||
      source.startsWith("@ariakit/") ||
      source === "base-ui" ||
      source.startsWith("@base-ui/") ||
      source.startsWith("@base-ui-components/"),
    fix: 'use the matching "@ilha/ui-sdk/*" headless part with its coatx/* recipe (e.g. Checkbox from "@ilha/ui-sdk/checkbox" with checkbox() from "coatx/checkbox")',
  },
  {
    test: (source) =>
      source.startsWith("@mui/") ||
      source.startsWith("@chakra-ui/") ||
      source.startsWith("@mantine/") ||
      source === "react-bootstrap" ||
      source === "reactstrap" ||
      source.startsWith("@blueprintjs/") ||
      source === "semantic-ui-react" ||
      source === "antd" ||
      source.startsWith("antd/"),
    fix: 'use the matching coatx/* recipe (e.g. button() from "coatx/button", input() from "coatx/input") with "@ilha/ui-sdk/*" parts for state',
  },
  {
    test: (source) =>
      source === "styled-components" || source.startsWith("@emotion/"),
    fix: "style with coatx/* recipes and stylex.create instead of CSS-in-JS",
  },
];

const uiKitFixFor = (source) =>
  UI_KIT_FIXES.find(({ test }) => test(source))?.fix ?? null;

const CONFIG_FILE_RE = /config\.[cm]?[tj]s$/u;

const callable = (value) => {
  const tag = tagOf(value);

  return (
    tag === "[object Function]" ||
    tag === "[object AsyncFunction]" ||
    tag === "[object GeneratorFunction]"
  );
};

const contextFilename = (context) => {
  if (callable(context.getPhysicalFilename)) {
    return context.getPhysicalFilename();
  }

  if (isString(context.filename)) {
    return context.filename;
  }

  if (callable(context.getFilename)) {
    return context.getFilename();
  }

  return "";
};

const noOtherUiKit = {
  create(context) {
    // Config files wire up build tooling (e.g. the Tailwind Vite plugin),
    // not app UI — the rule targets the bundle.
    const inConfig = CONFIG_FILE_RE.test(contextFilename(context));

    const checkSource = (source, node) => {
      if (inConfig || !isString(source)) {
        return;
      }

      const fix = uiKitFixFor(source);

      if (fix) {
        context.report({
          data: { fix, name: source },
          messageId: "uikit",
          node,
        });
      }
    };

    return {
      ImportDeclaration(node) {
        checkSource(node.source.value, node.source);
      },
      ImportExpression(node) {
        if (isStringLiteral(node.source)) {
          checkSource(node.source.value, node.source);
        }
      },
      CallExpression(node) {
        if (
          node.callee.type === "Identifier" &&
          node.callee.name === "require" &&
          isStringLiteral(node.arguments[0])
        ) {
          checkSource(node.arguments[0].value, node.arguments[0]);
        }
      },
    };
  },
  meta: {
    docs: {
      description:
        "No other UI kits — React, Tailwind, Radix/MUI/Chakra, CSS-in-JS — in a coatx app",
      url: `${DOCS}#no-other-ui-kit`,
    },
    messages: {
      uikit: `Import of "{{name}}" pulls in another UI kit, which conflicts with the coatx stack (Ilha + coatx recipes + "@ilha/ui-sdk/*"). Fix: {{fix}}. ${see("no-other-ui-kit")}`,
    },
    schema: [],
    type: "problem",
  },
};

module.exports = {
  meta: { name: "oxlint-plugin-coatx" },
  rules: {
    "no-utility-classes": noUtilityClasses,
    "no-hardcoded-color": noHardcodedColor,
    "no-unstyled-control": noUnstyledControl,
    "no-other-ui-kit": noOtherUiKit,
  },
};
