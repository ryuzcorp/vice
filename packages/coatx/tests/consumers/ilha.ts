import { button } from "coatx/button";
import { h, renderToString } from "ilha";

console.log(
  await renderToString(() =>
    h("button", { class: button({ variant: "outline" }) }, "hi")
  )
);
