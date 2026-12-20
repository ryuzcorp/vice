import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { button } from "coatx/button";
import h from "solid-js/h";
import { render } from "solid-js/web";

await GlobalRegistrator.register();

const host = document.createElement("div");

render(h("button", { class: button({ variant: "outline" }) }, "hi"), host);

console.log(host.innerHTML);
