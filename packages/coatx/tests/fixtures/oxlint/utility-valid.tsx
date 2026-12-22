import { button } from "coatx/button";

const layoutClass = "nav-link";

export const ValidUtilities = () => (
  <div>
    <nav class="nav-link">app class</nav>
    <ul class="seat seat-mine">app classes</ul>
    <section class="hero">app class</section>
    <h2 class="card-title">app class</h2>
    <p class="container border truncate touch dark-mode data-table">
      bare words that look structural but are not utilities
    </p>
    <button type="button" class={button({ variant: "outline" })}>
      recipe without a class option
    </button>
    <button type="button" class={button({ variant: "outline", class: layoutClass })}>
      non-literal class option
    </button>
  </div>
);
