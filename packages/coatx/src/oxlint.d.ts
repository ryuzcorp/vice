/** The opt-in `coatx/oxlint` JS plugin, loaded by oxlint through `jsPlugins`. */
declare const plugin: {
  meta: { name: string };
  rules: Record<
    | "no-hardcoded-color"
    | "no-other-ui-kit"
    | "no-unstyled-control"
    | "no-utility-classes",
    { create: (context: never) => object; meta: object }
  >;
};

export default plugin;
