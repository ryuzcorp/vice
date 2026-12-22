import { button, buttonStyles } from "coatx/button";
import { cx } from "coatx";

export const InvalidUtilities = ({ active }: { active: boolean }) => (
  <div>
    <span class="flex px-4">string literal</span>
    <span className={`grid ${active ? "md:hover:block" : "dark:bg-black/50"}`}>
      template literal
    </span>
    <span class={active ? "text-red-500" : "w-[100px]"}>expression</span>
    <button
      type="button"
      class={button({ variant: "outline", class: "hover:bg-blue-600 rounded-lg" })}
    >
      recipe class option
    </button>
    <span class={cx(buttonStyles.base, { class: "items-center justify-between gap-4" })}>
      cx class option
    </span>
  </div>
);
