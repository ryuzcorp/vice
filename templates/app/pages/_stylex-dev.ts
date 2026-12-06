// Dev-only StyleX wiring (client). In `vite dev` the app's `stylex.create`
// atoms are served from the plugin's `/virtual:stylex.css` endpoint (see
// `vite.config.ts`: `devMode: "css-only"`). There is no index.html for the
// plugin to inject into, so the client inlines the endpoint into a `<style>`
// element instead of a `<link>`: a link caches the first (partial)
// collection and never refreshes on client-side navigation, while the
// endpoint keeps growing as route modules transform. One fetch on startup,
// one after load (late route chunks), and one on every `stylex:css-update`
// HMR event is enough — no timers: every collection change bumps the shared
// version, the dev server polls it every 150ms and emits the event, and the
// load fetch always runs after the initial module graph settles, so every
// state converges to the latest CSS. Production inlines the atoms into the
// client CSS asset, so this module is a no-op there
// (`import.meta.env.DEV` compiles to `false`).
export function setupStylexDev(): void {
  if (typeof window === "undefined" || !import.meta.env.DEV) {
    return;
  }
  const HREF = "/virtual:stylex.css";
  const STYLE_ID = "__vice_stylex_dev__";

  function ensure(): HTMLStyleElement {
    let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
    if (!el) {
      el = document.createElement("style");
      el.id = STYLE_ID;
      document.head.appendChild(el);
    }
    return el;
  }

  let last = "";
  async function refresh(): Promise<void> {
    try {
      const res = await fetch(`${HREF}?t=${Date.now()}`, { cache: "no-store" });
      const css = await res.text();
      if (css !== last) {
        last = css;
        ensure().textContent = css;
      }
    } catch {
      // The endpoint only exists in `vite dev`; never fail the app for it.
    }
  }

  void refresh();
  if (document.readyState === "complete") {
    void refresh();
  } else {
    window.addEventListener("load", () => void refresh(), { once: true });
  }
  import.meta.hot?.on("stylex:css-update", () => void refresh());
}
