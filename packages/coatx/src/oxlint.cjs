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

/** Walk every descendant of an ESTree node (no parent pointers needed). */
const eachNode = (root, visit) => {
  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();

    if (!isNode(node)) {
      continue;
    }

    visit(node);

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

const isStringLiteral = (node) =>
  nodeType(node) === "Literal" && stringValue(node) !== null;

/**
 * Call `visit(value, node)` for every string literal and every template
 * quasi inside an expression (covers ternaries, clsx calls, arrow bodies,
 * object keys/values — anything nested in the expression).
 */
const eachStringIn = (root, visit) => {
  eachNode(root, (node) => {
    if (isStringLiteral(node)) {
      visit(node.value, node);
    } else if (node.type === "TemplateLiteral") {
      for (const quasi of node.quasis) {
        visit(quasi.value.cooked ?? "", quasi);
      }
    }
  });
};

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
const SIZE_VALUE = String.raw`(?:auto|full|screen|min|max|fit|px|${NUM}(?:px|r?em|%|vh|vw|vi|vb)?|${NUM}\s*/\s*${NUM}|\[.+\]|\(.+\))`;
const CONTAINER_VALUE = String.raw`(?:xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|prose|screen-[a-z]+)`;
const COLOR_VALUE = String.raw`(?:transparent|current|inherit|[a-z]+(?:-\d+)?|\[.+\]|\(.+\))`;

const CORE_PATTERNS = [
  // Display, position, isolation. Bare `container`/`table` are deliberately
  // absent: apps legitimately name custom classes that way.
  /^(?:flex|inline-flex|grid|inline-grid|block|inline-block|inline|contents|flow-root|list-item|hidden|static|fixed|absolute|relative|sticky|sr-only|not-sr-only|isolate)$/u,
  // Spacing: mt-2, px-4, m-auto.
  /^(?:m|p)(?:[trblxyse])?-(?:auto|px|NUM)$/u,
  // space-x-2, gap-4, gap-x-1.
  /^(?:space-[xy]|gap(?:-[xy])?)-(?:px|NUM|\[.+\])$/u,
  // Sizing: w-4, h-full, min-w-0, max-w-md, size-12.
  new RegExp(
    `^(?:w|h|size|min-w|max-w|min-h|max-h)-(${SIZE_VALUE}|${CONTAINER_VALUE})$`,
    "u"
  ),
  // Stacking and offsets: z-10, order-2, top-0, inset-x-4.
  new RegExp(
    `^(?:z-(?:auto|${NUM}|\\[.+\\])|order-(?:first|last|none|${NUM})|(?:top|right|bottom|left|inset|inset-x|inset-y|start|end)-(?:auto|full|px|${NUM}|${NUM}\\s*/\\s*${NUM}|\\[.+\\]|\\(.+\\)))$`,
    "u"
  ),
  // Flex/grid structure.
  /^(?:basis-(?:auto|full|NUM|NUM\s*\/\s*NUM|\[.+\]|\(.+\))|col-span-(?:NUM|full)|(?:col|row)-(?:start|end)-(?:auto|NUM|full)|grid-(?:cols|rows)-(?:NUM|none|subgrid|\[.+\])|grid-flow-(?:row|col|dense|row-dense|col-dense)|auto-(?:cols|rows)-(?:auto|min|max|fr|\[.+\]))$/u,
  /^(?:flex(?:-(?:row|row-reverse|col|col-reverse|wrap|wrap-reverse|nowrap|1|auto|initial|none|grow|shrink))?|grow(?:-0)?|shrink(?:-0)?)$/u,
  /^(?:items-(?:start|end|center|baseline|stretch)|justify-(?:normal|start|end|center|between|around|evenly|stretch)|justify-items-(?:start|end|center|stretch)|justify-self-(?:auto|start|end|center|stretch)|self-(?:auto|start|end|center|stretch|baseline)|place-content-(?:normal|center|start|end|between|around|evenly|baseline|stretch)|place-items-(?:start|end|center|baseline|stretch)|place-self-(?:auto|start|end|center|stretch)|content-(?:normal|center|start|end|between|around|evenly|baseline|stretch))$/u,
  // Typography: text-sm, font-bold, leading-6, tracking-wide, text-red-500.
  new RegExp(
    `^text-(?:xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl|left|center|right|justify|start|end|wrap|nowrap|balance|pretty|uppercase|lowercase|capitalize|normal-case|underline|overline|line-through|no-underline|ellipsis|clip|italic|not-italic|${COLOR_VALUE})$`,
    "u"
  ),
  /^(?:font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black|\[.+\]|\(.+\))|leading-(?:none|tight|snug|normal|relaxed|loose|NUM|\[.+\]|\(.+\))|tracking-(?:tighter|tight|normal|wide|wider|widest|\[.+\]))$/u,
  /^(?:align-(?:baseline|top|middle|bottom|text-top|text-bottom|sub|super)|whitespace-(?:normal|nowrap|pre|pre-line|pre-wrap|break-spaces)|break-(?:normal|words|all|keep)|uppercase|lowercase|capitalize|normal-case|italic|not-italic|overline|line-through|no-underline)$/u,
  // Backgrounds and gradients (opacity modifiers like bg-black/50 accepted).
  new RegExp(
    `^(?:bg-(?:transparent|current|inherit|cover|contain|auto|fixed|local|scroll|repeat|no-repeat|repeat-x|repeat-y|repeat-round|repeat-space|bottom|center|top|left|right|clip-[a-z]+|${COLOR_VALUE})|bg-(?:linear|radial|conic)-.+|from-(?:transparent|current|inherit|${COLOR_VALUE})|via-(?:transparent|current|inherit|${COLOR_VALUE})|to-(?:transparent|current|inherit|${COLOR_VALUE}))$`,
    "u"
  ),
  // Borders, rings, shape, shadow (bare words excluded: apps own `.border`).
  new RegExp(
    `^(?:border(?:-[trblxyse])?-(?:${NUM}|[a-z]+(?:-${NUM})?|\\[.+\\]|\\(.+\\))|border-(?:collapse|separate|solid|dashed|dotted|double|hidden|none)|rounded-.+|shadow-.+|outline-.+|ring-.+|ring-offset-.+)$`,
    "u"
  ),
  // Effects and motion.
  /^(?:opacity-NUM|scale(?:-[xy])?-NUM|rotate-NUM|translate-[xy]-.+|skew-[xy]?-.+|transform-(?:gpu|cpu|none)|transition-[a-z]+|duration-NUM|delay-NUM|ease-[a-z-]+|animate-[a-z-]+)$/u,
  // Interactivity and overflow.
  /^(?:cursor-[a-z-]+|pointer-events-(?:none|auto)|select-(?:none|text|all|auto)|resize-[xy]|overflow(?:-[xy])?-(?:auto|hidden|clip|visible|scroll)|overscroll(?:-[xy])?-(?:auto|contain|none)|scroll-(?:m|p)(?:[trblxy])?-.+|scroll-(?:smooth|auto)|snap-.+|touch-(?:auto|none|pan-x|pan-y|pinch-zoom|manipulation)|will-change-.+)$/u,
  // Object fit, aspect, floats, tables, lists.
  /^(?:object-.+|aspect-(?:square|video|auto|\[.+\])|float-(?:left|right|none|start|end)|clear-(?:left|right|both|none|start|end)|columns-(?:NUM|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|auto)|table-(?:auto|fixed)|caption-(?:top|bottom)|list-(?:inside|outside|disc|decimal|none|\[.+\])|appearance-none|box-(?:border|content)|decoration-.+|underline-offset-.+)$/u,
  // Filters, SVG paint, misc.
  new RegExp(
    `^(?:blur-(?:xs|sm|md|lg|xl|2xl|3xl|none|\\[.+\\])|grayscale|invert|sepia|saturate-${NUM}|brightness-${NUM}|contrast-${NUM}|hue-rotate-.+|drop-shadow(?:-[a-z]+)?|backdrop-.+|filter-[a-z-]+|fill-(?:none|current|${COLOR_VALUE})|stroke-(?:none|current|${NUM}|${COLOR_VALUE})|accent-(?:current|${COLOR_VALUE})|caret-.+|content-.+|forced-color-adjust-.+)$`,
    "u"
  ),
  // Arbitrary values: w-[100px], bg-[#fff], grid-cols-[1fr_auto].
  /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*-\[.+\]$/u,
].map((pattern) =>
  pattern instanceof RegExp
    ? new RegExp(
        pattern.source.replaceAll("NUM", NUM),
        pattern.flags.includes("u") ? pattern.flags : `${pattern.flags}u`
      )
    : pattern
);

/** Strip variant prefixes (`md:hover:`) and modifiers (`-mt-2`, `flex!`). */
const coreOfToken = (token) => {
  let core = token.replace(/^!/u, "").replace(/!$/u, "");

  if (core.startsWith("-")) {
    core = core.slice(1);
  }

  if (!core.includes(":")) {
    return core;
  }

  const segments = core.split(":");
  const head = segments.slice(0, -1);

  if (!head.every(isVariantSegment)) {
    return null;
  }

  return segments.at(-1) ?? null;
};

const isUtilityToken = (token) => {
  const core = coreOfToken(token);

  if (core === null || core === "") {
    return false;
  }

  if (CORE_PATTERNS.some((re) => re.test(core))) {
    return true;
  }

  // Opacity modifiers (`bg-black/50`): strip the suffix and re-test, so
  // fractional sizes (`w-1/2`) still match on their own first.
  return (
    core.includes("/") &&
    CORE_PATTERNS.some((re) => re.test(core.replace(/\/[^/]+$/u, "")))
  );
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

    const reportToken = (token, node) => {
      context.report({ data: { name: token }, messageId: "utility", node });
    };

    const checkText = (value, node) => {
      for (const token of splitTokens(value)) {
        if (isUtilityToken(token)) {
          reportToken(token, node);
        }
      }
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

    /** Like eachStringIn, but never descends into tracked recipe calls. */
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

    const checkClassValue = (value) => {
      if (!value) {
        return;
      }

      if (isStringLiteral(value)) {
        checkText(stringValue(value) ?? "", value);
      } else if (value.type === "JSXExpressionContainer") {
        eachClassStringIn(value.expression, (text, strNode) => {
          checkText(text, strNode);
        });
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
            checkText(prop.value.value, prop.value);
          } else {
            eachStringIn(prop.value, (text, strNode) => {
              checkText(text, strNode);
            });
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
      utility: `Class "{{name}}" looks like a Tailwind utility, which has no styles behind it in a coatx app (coatx ships its own pre-compiled CSS). Fix: use a coatx recipe such as button() from "coatx/button" for controls — layout via stylex.create, interactive widgets via "@ilha/ui-sdk/*" parts. ${see("no-utility-classes")}`,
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

const COLOR_FN_RE = /\b(?:rgba?|hsla?|hwb|lab|lch|oklch|oklab|color)\s*\(/iu;

/** Property names whose values may embed a colour inside a shorthand. */
const COLOR_PROP_RE =
  /color|background|border|outline|fill|stroke|shadow|decoration|caret|accent|column-rule|flood|lighting/iu;

const hasNamedColorWord = (value) =>
  value
    .split(/[\s,()/]+/u)
    .some(
      (word) =>
        word !== "" &&
        !ALLOWED_COLOR_WORDS.has(word.toLowerCase()) &&
        NAMED_COLORS.has(word.toLowerCase())
    );

/**
 * Decide whether a style string hardcodes a colour. `var()` (token
 * references), `url()` (ids/gradients by reference) and `color-mix()` over
 * tokens are always allowed; bare `stylex` keys such as grid areas or font
 * stacks only match on an exact named colour.
 */
const isHardcodedColor = (value, { shorthand = false } = {}) => {
  const text = value.trim();

  if (
    text === "" ||
    text.includes("var(") ||
    text.includes("url(") ||
    /color-mix\s*\(/iu.test(text)
  ) {
    return false;
  }

  if (HEX_RE.test(text) || COLOR_FN_RE.test(text)) {
    return true;
  }

  return shorthand
    ? hasNamedColorWord(text)
    : NAMED_COLORS.has(text.toLowerCase());
};

const noHardcodedColor = {
  create(context) {
    const stylexNamespaces = new Set(["stylex"]);
    const stylexCreators = new Set();

    const reportColor = (value, node, messageId) => {
      context.report({ data: { name: value.trim() }, messageId, node });
    };

    const checkObjectValue = (value, messageId, shorthand) => {
      if (isStringLiteral(value)) {
        if (isHardcodedColor(value.value, { shorthand })) {
          reportColor(value.value, value, messageId);
        }
      } else if (value?.type === "TemplateLiteral") {
        for (const quasi of value.quasis) {
          const text = quasi.value.cooked ?? "";

          if (isHardcodedColor(text, { shorthand })) {
            reportColor(text, quasi, messageId);
          }
        }
      }
    };

    /** Walk a style object: colour keys match shorthands, anything nests. */
    const checkStyleObject = (node, messageId) => {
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

        if (prop.value?.type === "ObjectExpression") {
          checkStyleObject(prop.value, messageId);
        } else if (prop.value?.type === "ArrayExpression") {
          for (const element of prop.value.elements) {
            if (element?.type === "ObjectExpression") {
              checkStyleObject(element, messageId);
            } else {
              checkObjectValue(element, messageId, true);
            }
          }
        } else {
          checkObjectValue(
            prop.value,
            messageId,
            key !== null && COLOR_PROP_RE.test(key)
          );
        }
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
          // `style="color: red"` — split declarations so only colour
          // properties match shorthands; anything else needs an exact word.
          for (const declaration of value.value.split(";")) {
            const colon = declaration.indexOf(":");

            if (colon === -1) {
              if (isHardcodedColor(declaration)) {
                reportColor(declaration, value, "styleColor");
              }

              continue;
            }

            const prop = declaration.slice(0, colon).trim();
            const propValue = declaration.slice(colon + 1);

            if (
              isHardcodedColor(propValue, {
                shorthand: COLOR_PROP_RE.test(prop),
              })
            ) {
              reportColor(propValue, value, "styleColor");
            }
          }
        } else if (value.type === "JSXExpressionContainer") {
          const { expression } = value;

          if (expression.type === "ObjectExpression") {
            checkStyleObject(expression, "styleColor");
          } else if (
            expression.type === "TemplateLiteral" ||
            isStringLiteral(expression)
          ) {
            checkObjectValue(expression, "styleColor", true);
          } else {
            eachStyleStringIn(expression, (text, strNode) => {
              if (isHardcodedColor(text, { shorthand: true })) {
                reportColor(text, strNode, "styleColor");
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
            checkStyleObject(arg, "stylexColor");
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
      styleColor: `Hardcoded colour "{{name}}" in a JSX style value. Fix: use a coatx token via themeVars({ colors: {...} }) from "coatx/themes.stylex" or a var(--token) reference instead of the literal. ${see("no-hardcoded-color")}`,
      stylexColor: `Hardcoded colour "{{name}}" in a stylex.create value (layout only). Fix: move the colour into a coatx token via themeVars({ colors: {...} }) from "coatx/themes.stylex" and reference var(--token) here. ${see("no-hardcoded-color")}`,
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
