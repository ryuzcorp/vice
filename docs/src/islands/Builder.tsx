import { atom, watch } from "ilha";
import { badge } from "coatx/badge";
import { button } from "coatx/button";
import {
  card,
  cardContent,
  cardDescription,
  cardHeader,
  cardTitle,
} from "coatx/card";
import { input } from "coatx/input";
import { label } from "coatx/label";
import { theme } from "coatx/themes.stylex";

export interface ExampleMeta {
  name: string;
  title: string;
  summary: string;
  template: "app" | "website";
  requires?: string[];
}

interface BuilderProps {
  examples: ExampleMeta[];
}

type Pm = "bun" | "npm" | "pnpm";

const CREATE: Record<Pm, string> = {
  bun: "bun create",
  npm: "npm create",
  pnpm: "pnpm create",
};

export function Builder({ examples }: BuilderProps) {
  const dir = atom("my-app");
  const template = atom<"app" | "website">("app");
  const picked = atom<string[]>([]);
  const pm = atom<Pm>("bun");
  const install = atom(true);
  const git = atom(true);
  const yes = atom(false);
  const copied = atom("");
  // Follow Blume's dark mode: scope the island in coatx's theme so recipe
  // tokens (card surfaces, input backgrounds) track light/dark.
  const mode = atom<"light" | "dark">("light");
  watch.once(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const sync = () =>
      mode.set(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  });


  const byName = (name: string) => examples.find((e) => e.name === name);

  const setTemplate = (t: "app" | "website") => {
    template.set(t);
    picked.set(picked().filter((n) => byName(n)?.template === t));
  };

  const toggle = (name: string) => {
    const meta = byName(name);
    if (!meta || meta.template !== template()) return;
    const cur = new Set(picked());
    if (cur.has(name)) {
      cur.delete(name);
      // Drop dependents whose requirements are no longer satisfied.
      let changed = true;
      while (changed) {
        changed = false;
        for (const e of examples) {
          if (
            cur.has(e.name) &&
            (e.requires ?? []).some((r) => !cur.has(r))
          ) {
            cur.delete(e.name);
            changed = true;
          }
        }
      }
    } else {
      cur.add(name);
      for (const r of meta.requires ?? []) cur.add(r);
    }
    picked.set(examples.filter((e) => cur.has(e.name)).map((e) => e.name));
  };

  const quote = (s: string) =>
    /^[A-Za-z0-9_./-]+$/.test(s) ? s : `'${s.replace(/'/g, `'\\''`)}'`;

  const command = () => {
    const parts = [
      `${CREATE[pm()]} vice`,
      quote(dir().trim() || "my-app"),
      `--template ${template()}`,
    ];
    const sel = picked();
    if (sel.length > 0) parts.push(`--examples ${sel.join(",")}`);
    if (pm() !== "bun") parts.push(`--pm ${pm()}`);
    if (!install()) parts.push("--no-install");
    if (!git()) parts.push("--no-git");
    if (yes()) parts.push("--yes");
    return parts.join(" ");
  };

  const payload = () =>
    JSON.stringify({
      dir: dir().trim() || "my-app",
      template: template(),
      examples: picked(),
      pm: pm(),
      install: install(),
      git: git(),
      yes: yes(),
    });

  const jsonCommand = () => `vice create-json --json '${payload()}'`;

  const copy = async (which: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    copied.set(which);
    setTimeout(() => copied.set(""), 1600);
  };

  return (
    <div class={theme(mode(), { class: "vice-new" })}>
      <section class={card()}>
        <div class={cardHeader()}>
          <h2 class={cardTitle()}>Project</h2>
          <p class={cardDescription()}>
            Name it, pick a template and a package manager.
          </p>
        </div>
        <div class={cardContent()}>
          <div class="vice-field">
            <label class={label()} for="vice-dir">
              Directory
            </label>
            <input
              id="vice-dir"
              class={input()}
              value={dir()}
              oninput={(e) => dir.set((e.target as HTMLInputElement).value)}
            />
          </div>
          <div class="vice-field">
            <span class={label()} id="vice-template-label">
              Template
            </span>
            <div
              class="vice-radio-row"
              role="radiogroup"
              aria-labelledby="vice-template-label"
            >
              <label class="vice-radio">
                <input
                  type="radio"
                  name="vice-template"
                  checked={template() === "app"}
                  onchange={() => setTemplate("app")}
                />
                app <span class="vice-hint">interactive · Void + Ilha + D1</span>
              </label>
              <label class="vice-radio">
                <input
                  type="radio"
                  name="vice-template"
                  checked={template() === "website"}
                  onchange={() => setTemplate("website")}
                />
                website <span class="vice-hint">content · Astro + Ilha</span>
              </label>
            </div>
          </div>
          <div class="vice-field">
            <label class={label()} for="vice-pm">
              Package manager
            </label>
            <select
              id="vice-pm"
              class={input()}
              value={pm()}
              onchange={(e) => pm.set((e.target as HTMLSelectElement).value as Pm)}
            >
              <option value="bun">bun</option>
              <option value="npm">npm</option>
              <option value="pnpm">pnpm</option>
            </select>
          </div>
          <div class="vice-checks">
            <label class="vice-check">
              <input
                type="checkbox"
                checked={install()}
                onchange={() => install.set(!install())}
              />
              Install dependencies
            </label>
            <label class="vice-check">
              <input
                type="checkbox"
                checked={git()}
                onchange={() => git.set(!git())}
              />
              Initialize git
            </label>
            <label class="vice-check">
              <input
                type="checkbox"
                checked={yes()}
                onchange={() => yes.set(!yes())}
              />
              Non-interactive (--yes)
            </label>
          </div>
        </div>
      </section>

      <section class={card()}>
        <div class={cardHeader()}>
          <h2 class={cardTitle()}>Examples</h2>
          <p class={cardDescription()}>
            Features compose on top. Requirements resolve automatically —
            photos brings passkeys; switching template drops the other
            side's picks.
          </p>
        </div>
        <div class={cardContent()}>
          <ul class="vice-examples">
            {examples.map((e) => {
              const usable = () => e.template === template();
              const on = () => picked().includes(e.name);
              return (
                <li
                  class={
                    usable() ? "vice-example" : "vice-example vice-disabled"
                  }
                >
                  <label class="vice-example-label">
                    <input
                      type="checkbox"
                      checked={on()}
                      disabled={!usable()}
                      onchange={() => toggle(e.name)}
                    />
                    <span>
                      <span class="vice-example-title">
                        {e.title} <span class={badge()}>{e.template}</span>
                        {(e.requires ?? []).length > 0 ? (
                          <span class={badge()}>
                            needs {(e.requires ?? []).join(", ")}
                          </span>
                        ) : null}
                      </span>
                      <span class="vice-example-summary">{e.summary}</span>
                      {!usable() ? (
                        <span class="vice-example-note">
                          {e.template}-template only — switch template to
                          enable.
                        </span>
                      ) : null}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section class={card()}>
        <div class={cardHeader()}>
          <h2 class={cardTitle()}>Command</h2>
          <p class={cardDescription()}>
            Live — updates as you toggle. Copy it, or use the JSON payload.
          </p>
        </div>
        <div class={cardContent()}>
          <pre class="vice-cmd">{command()}</pre>
          <div class="vice-cta-row">
            <button
              type="button"
              class={button()}
              onclick={() => copy("cmd", command())}
            >
              {copied() === "cmd" ? "Copied" : "Copy command"}
            </button>
          </div>
          <pre class="vice-cmd">{jsonCommand()}</pre>
          <div class="vice-cta-row">
            <button
              type="button"
              class={button({ variant: "outline" })}
              onclick={() => copy("json", jsonCommand())}
            >
              {copied() === "json" ? "Copied" : "Copy JSON command"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
