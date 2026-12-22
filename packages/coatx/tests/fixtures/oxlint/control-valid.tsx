import { Checkbox } from "@ilha/ui-sdk/checkbox";
import { checkbox } from "coatx/checkbox";
import { button } from "coatx/button";
import { input } from "coatx/input";
import { nativeSelect } from "coatx/native-select";
import { textarea } from "coatx/textarea";

export const ValidControls = (props: { extra: Record<string, unknown> }) => (
  <div>
    <button type="button" class={button()}>
      save
    </button>
    <button type="button" className={button({ variant: "ghost" })}>
      cancel
    </button>
    <input class={input()} type="text" placeholder="name" />
    <input type="hidden" value="token" />
    <input type="checkbox" class={checkbox()} />
    <Checkbox class={checkbox()} />
    <select class={nativeSelect()}>
      <option>one</option>
    </select>
    <textarea class={textarea()} rows={3} />
    <button {...props.extra}>spread may carry a class</button>
  </div>
);
