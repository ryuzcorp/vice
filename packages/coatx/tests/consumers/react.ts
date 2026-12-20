import { button } from "coatx/button";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const html = renderToString(
  createElement("button", { className: button({ variant: "outline" }) }, "hi")
);

console.log(html);
