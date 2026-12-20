import { button } from "coatx/button";
import { h } from "preact";
import render from "preact-render-to-string";

console.log(
  render(h("button", { class: button({ variant: "outline" }) }, "hi"))
);
