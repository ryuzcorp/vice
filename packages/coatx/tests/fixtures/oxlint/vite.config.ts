// Build tooling is not app UI: the Tailwind Vite plugin in a config file
// must not trip no-other-ui-kit.
import tailwindcss from "@tailwindcss/vite";

export default tailwindcss();
