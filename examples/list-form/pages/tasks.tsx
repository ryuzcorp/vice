import { Checkbox, CheckboxIndicator } from "@ilha/ui-sdk/checkbox";
import { Progress, ProgressIndicator, ProgressTrack } from "@ilha/ui-sdk/progress";
import { Form, Link, useForm } from "@ilha/void";
import * as stylex from "@stylexjs/stylex";
import { badge } from "coatx/badge";
import { button } from "coatx/button";
import { card, cardContent, cardHeader, cardTitle } from "coatx/card";
import { checkbox, checkboxIndicator } from "coatx/checkbox";
import { empty, emptyContent, emptyDescription, emptyMedia, emptyTitle } from "coatx/empty";
import { fieldError } from "coatx/field";
import { input } from "coatx/input";
import { progress, progressIndicator, progressTrack } from "coatx/progress";
import { colors } from "coatx/tokens.stylex";
import { atom, batch, watch } from "ilha";
import { Pencil, Sparkles, Trash2 } from "lucide";
import type { IconNode } from "lucide";

import { FILTERS, MAX_TEXT } from "./_tasks.ts";
import type { Filter, Task } from "./_tasks.ts";
import type { Props } from "./tasks.server.ts";

// Page chrome in StyleX (stack, rows, list rhythm); surfaces and controls
// are coatx recipes, interactive widgets are `@ilha/ui-sdk` parts.
const styles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  headerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.5rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    minWidth: 0,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem",
  },
  rowText: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: "auto",
    minWidth: 0,
    overflowWrap: "break-word",
  },
  rowTextDone: {
    color: colors.mutedForeground,
    textDecorationLine: "line-through",
  },
  inlineForm: {
    display: "flex",
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: "auto",
    gap: "0.5rem",
    minWidth: 0,
  },
  growInput: {
    flexGrow: 1,
    minWidth: 0,
  },
  filterNav: {
    display: "flex",
    gap: "0.25rem",
    width: "100%",
  },
  filterLink: {
    flexGrow: 1,
    minHeight: "2.75rem",
  },
  iconButton: {
    minHeight: "2.75rem",
    minWidth: "2.75rem",
  },
  addButton: {
    minHeight: "2.75rem",
  },
  suggestions: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "0.5rem",
  },
  suggestion: {
    minHeight: "2.75rem",
  },
  toggleWrap: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "2.75rem",
    minWidth: "2.75rem",
  },
});

const FILTER_LABEL: Record<Filter, string> = {
  all: "All",
  active: "Active",
  done: "Done",
};

// Starter ideas for an empty list. Tapping one fills the input below — a
// progressive enhancement over the form, which posts to the server and works
// with no JavaScript at all.
const SUGGESTIONS = ["Buy milk", "Water the plants", "Read 20 pages"];

// Renders a Lucide icon node (plain data): the shared 24px outline style.
function Icon({ icon, size = 16 }: { icon: IconNode; size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden={true}
    >
      {icon.map(([tag, attrs], index) => {
        const Tag = tag as
          | "circle"
          | "ellipse"
          | "g"
          | "line"
          | "path"
          | "polygon"
          | "polyline"
          | "rect";
        return <Tag key={index} {...attrs} />;
      })}
    </svg>
  );
}

function ItemRow({ item }: { item: Task }) {
  const toggle = useForm("/tasks" as string, { intent: "toggle", id: item.id });
  const edit = useForm("/tasks" as string, { intent: "edit", id: item.id, text: item.text });
  const remove = useForm("/tasks" as string, { intent: "remove", id: item.id });
  // Per-row edit mode. Save closes the form right away (optimistic): when
  // validation fails the 422 errors stay on the form, so reopening Edit
  // shows them next to the input.
  const editing = atom(false);
  return (
    <li class={stylex.attrs(styles.row).class}>
      {/* 44px tap target; the box itself is the toggle. Controlled from the
        server state: the loader re-runs after every post. */}
      <span class={stylex.attrs(styles.toggleWrap).class}>
        <Checkbox
          checked={item.done}
          disabled={toggle.pending}
          aria-label={item.done ? `Mark ${item.text} as not done` : `Mark ${item.text} as done`}
          onCheckedChange={() => toggle.post()}
          class={checkbox()}
        >
          <CheckboxIndicator class={checkboxIndicator()}>
            <Icon icon={CheckIcon} size={14} />
          </CheckboxIndicator>
        </Checkbox>
      </span>
      {editing() ? (
        <Form form={edit} class={stylex.attrs(styles.inlineForm).class}>
          <input
            name="text"
            aria-label={`Edit ${item.text}`}
            maxlength={MAX_TEXT}
            value={edit.data.text}
            oninput={(event) => edit.setData("text", event.currentTarget.value)}
            aria-invalid={edit.errors.text ? true : undefined}
            class={input({
              invalid: Boolean(edit.errors.text),
              class: stylex.attrs(styles.growInput).class,
            })}
          />
          <button
            type="submit"
            disabled={edit.pending}
            onclick={() => editing.set(false)}
            class={button({ class: stylex.attrs(styles.addButton).class })}
          >
            {edit.pending ? "Saving…" : "Save"}
          </button>
          <button
            type="button"
            onclick={() => editing.set(false)}
            class={button({
              variant: "ghost",
              class: stylex.attrs(styles.addButton).class,
            })}
          >
            Cancel
          </button>
          {edit.errors.text ? <p class={fieldError()}>{edit.errors.text}</p> : null}
        </Form>
      ) : (
        <span
          {...(item.done
            ? stylex.attrs(styles.rowText, styles.rowTextDone)
            : stylex.attrs(styles.rowText))}
        >
          {item.text}
        </span>
      )}
      {editing() ? null : (
        <button
          type="button"
          onclick={() => editing.set(true)}
          aria-label={`Edit ${item.text}`}
          title="Edit"
          class={button({
            variant: "ghost",
            size: "icon",
            class: stylex.attrs(styles.iconButton).class,
          })}
        >
          <Icon icon={Pencil} />
        </button>
      )}
      <Form form={remove}>
        <button
          type="submit"
          disabled={remove.pending}
          aria-label={`Remove ${item.text}`}
          title="Remove"
          class={button({
            variant: "ghost",
            size: "icon",
            class: stylex.attrs(styles.iconButton).class,
          })}
        >
          <Icon icon={Trash2} />
        </button>
      </Form>
    </li>
  );
}

// Check glyph for the toggle indicator (Lucide's `check` path).
const CheckIcon: IconNode = [["path", { d: "M20 6 9 17l-5-5" }]];

// The progress fill, as a `Progress` part: label and value for assistive
// tech, a track with a filling indicator. Keyed by count (see below): each
// change remounts with fresh markup instead of relying on in-place updates.
function TaskProgress({ done, total }: { done: number; total: number }) {
  return (
    <Progress value={done} max={total} aria-label={`${done} of ${total} done`} class={progress()}>
      <ProgressTrack class={progressTrack()}>
        <ProgressIndicator class={progressIndicator()} />
      </ProgressTrack>
    </Progress>
  );
}

export default function Tasks({ items, filter, counts }: Props) {
  const add = useForm("/tasks" as string, { intent: "add", text: "" });
  // A successful add leaves the typed text in the box (form state survives
  // the prop refresh), so clear it once per success. Validation failures
  // never set `wasSuccessful`, so the text stays for fixing. This is
  // `setData`, not `reset`: success snapshots the data as the new baseline,
  // so `reset` would restore the just-submitted text. `cleared` makes the
  // clear one-shot: `wasSuccessful` stays set until the next submit, and a
  // render in between must not wipe text typed for that submit. Without JS
  // the server redirect already returns an empty input, so this only runs
  // hydrated.
  const cleared = atom(false);
  if (add.pending && cleared()) {
    cleared.set(false);
  }
  if (add.wasSuccessful && !cleared() && add.data.text !== "") {
    batch(() => {
      cleared.set(true);
      add.setData("text", "");
    });
  }
  // The forms are server-rendered, but their handlers exist only after the
  // client hydrates: a click before that would be lost. Controls stay
  // disabled until then.
  const mounted = atom(false);
  watch.once(() => {
    if (typeof window === "undefined") {
      return;
    }
    mounted.set(true);
  });
  const total = counts.all;
  const done = counts.done;
  // The pill reports progress, never a false celebration: nothing when the
  // list is empty, "All done" only with ≥1 item and zero left.
  const pill = total === 0 ? null : done === total ? "All done" : `${done} of ${total} done`;

  function suggest(text: string) {
    add.setData("text", text);
    if (typeof document !== "undefined") {
      document.getElementById("new-item")?.focus();
    }
  }

  return (
    <div class={stylex.attrs(styles.stack).class}>
      <section aria-labelledby="tasks-title" class={card()}>
        <div class={cardHeader()}>
          <div class={stylex.attrs(styles.headerRow).class}>
            <h1 id="tasks-title" class={cardTitle()}>
              Tasks
            </h1>
            {pill ? (
              <span role="status" class={badge()}>
                {pill}
              </span>
            ) : null}
          </div>
        </div>
        <div class={cardContent()}>
          {/* Progress in the brand accent. Hidden until the first item —
            an empty list has nothing to measure. Keyed by count: each
            change remounts with fresh markup. */}
          {total ? <TaskProgress key={`${done}/${total}`} done={done} total={total} /> : null}
          {/* Filter tabs are plain links with a query param, so filtering
            works without JavaScript: the loader reads `?filter=` and the
            server renders the matching rows. */}
          <nav aria-label="Filter tasks" class={stylex.attrs(styles.filterNav).class}>
            {FILTERS.map((value) => (
              <Link
                key={value}
                href={value === "all" ? "/tasks" : `/tasks?filter=${value}`}
                aria-current={filter === value ? "page" : undefined}
                class={button({
                  variant: filter === value ? "default" : "ghost",
                  class: stylex.attrs(styles.filterLink).class,
                })}
              >
                {FILTER_LABEL[value]} (
                {value === "all" ? counts.all : value === "active" ? counts.active : counts.done})
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section aria-label="Tasks" class={card()}>
        <div class={cardContent()}>
          <fieldset disabled={!mounted()} class={stylex.attrs(styles.form).class}>
            {items.length ? (
              <ul class={stylex.attrs(styles.list).class}>
                {items.map((item) => (
                  <ItemRow key={item.id} item={item} />
                ))}
              </ul>
            ) : filter === "all" ? (
              <div role="status" class={empty()}>
                <div class={emptyMedia({ variant: "icon" })}>
                  <Icon icon={Sparkles} size={24} />
                </div>
                <p class={emptyTitle()}>A fresh list</p>
                <p class={emptyDescription()}>
                  Add the first thing below — or start from one of these.
                </p>
                <div class={emptyContent()}>
                  <div class={stylex.attrs(styles.suggestions).class}>
                    {SUGGESTIONS.map((text) => (
                      <button
                        key={text}
                        type="button"
                        onclick={() => suggest(text)}
                        class={button({
                          variant: "outline",
                          size: "sm",
                          class: stylex.attrs(styles.suggestion).class,
                        })}
                      >
                        {text}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div role="status" class={empty()}>
                <p class={emptyDescription()}>
                  {filter === "active"
                    ? "Nothing left to do. Enjoy the clear list — or add the next thing below."
                    : "Nothing completed yet. Tick something off and it shows up here."}
                </p>
              </div>
            )}
            <Form form={add} class={stylex.attrs(styles.inlineForm).class}>
              <input
                id="new-item"
                name="text"
                aria-label="New item"
                placeholder="Add an item"
                maxlength={MAX_TEXT}
                value={add.data.text}
                oninput={(event) => add.setData("text", event.currentTarget.value)}
                aria-invalid={add.errors.text ? true : undefined}
                class={input({
                  invalid: Boolean(add.errors.text),
                  class: stylex.attrs(styles.growInput).class,
                })}
              />
              <button
                type="submit"
                disabled={add.pending}
                class={button({ class: stylex.attrs(styles.addButton).class })}
              >
                {add.pending ? "Adding…" : "Add"}
              </button>
            </Form>
            {add.errors.text ? <p class={fieldError()}>{add.errors.text}</p> : null}
          </fieldset>
        </div>
      </section>
    </div>
  );
}
