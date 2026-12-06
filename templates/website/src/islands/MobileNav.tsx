// The mobile nav: a `@ilha/ui-sdk` Menu (headless behavior, same
// `data-*` state attributes as ui-sdk) styled with one coatx recipe per
// part. Static classes keep server HTML and the hydrated island in sync;
// `highlighted` is the only JS-driven variant, read from the part state.
// Without JS the trigger cannot open, so a `<noscript>` row keeps the
// links reachable — and crawlers see plain anchors either way.
import * as stylex from "@stylexjs/stylex";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ilha/ui-sdk/menu";
import { button } from "coatx/button";
import { menuContent, menuItem } from "coatx/menu";

export interface NavLink {
  href: string;
  label: string;
}

const wrapper = stylex.create({
  root: {
    position: "relative",
  },
  fallback: {
    display: "flex",
    gap: "0.5rem",
    overflowX: "auto",
    paddingBottom: "0.25rem",
  },
});

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      width="20"
      height="20"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export default function MobileNav({ links, current }: { links: NavLink[]; current: string }) {
  return (
    <div {...stylex.props(wrapper.root)}>
      <Menu>
        <MenuTrigger
          class={button({ variant: "outline", size: "sm" })}
          aria-label="Open navigation menu"
        >
          <MenuIcon /> Menu
        </MenuTrigger>
        <MenuContent class={menuContent()}>
          {links.map((link) => (
            <MenuItem
              key={link.href}
              value={link.href}
              closeOnSelect={true}
              aria-current={current === link.href ? "page" : undefined}
              onSelect={() => {
                window.location.href = link.href;
              }}
              // Static: @ilha/ui-sdk sets `data-highlighted` on the item
              // and the coatx recipe styles that attribute. No
              // `class={(state) => …}` callback needed.
              class={menuItem()}
            >
              {link.label}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
      <noscript>
        <nav aria-label="Primary" {...stylex.props(wrapper.fallback)}>
          {links.map((link) => (
            <a key={link.href} href={link.href} class={button({ variant: "ghost", size: "sm" })}>
              {link.label}
            </a>
          ))}
        </nav>
      </noscript>
    </div>
  );
}
