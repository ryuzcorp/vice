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
    <p class="block flex">weak tokens alone stay silent</p>
    <p class="text-muted">plausible app colour name</p>
    <p class="text-block bg-image to-top">arbitrary words in open families</p>
    <p class="from-email from-user via-email">more arbitrary words</p>
    <p class="content-header object-cover">weak families per the docs</p>
    <p class="snap-shot rounded-box transition-group cursor-blink">
      never valid tailwind, never reported
    </p>
    <p class="max-w-screen resize-handle animate-in-card stroke-icon underline">
      never valid, or weak without strong company
    </p>
    <p class="foo:flex">unknown variant prefixes stay silent</p>
    <button type="button" class={button({ variant: "outline" })}>
      recipe without a class option
    </button>
    <button type="button" class={button({ variant: "outline", class: layoutClass })}>
      non-literal class option
    </button>
  </div>
);
