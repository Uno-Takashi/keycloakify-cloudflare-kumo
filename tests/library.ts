/**
 * What the tests need to know about the component library of this theme.
 * Every other test file is the same in all themes of the family.
 */
import { kit } from "../kits/kit.ts";

/** One entry for each folder in `kits/`. */
const kits = {
    kumo2: {
        name: "Kumo",

        /** Packages only the kit may import. */
        packages:
            /^(@cloudflare\/|@base-ui\/|@phosphor-icons\/|@fontsource-variable\/|tailwindcss|@tailwindcss\/)/,

        /**
         * Whether the library's own colours have the contrast WCAG AA asks for (4.5:1).
         * As far as axe can tell, Kumo's do. It leaves out text on a gradient, which is the main button:
         * docs/limits.md says how much that has.
         */
        paletteHasEnoughContrast: { light: true, dark: true },

        /** A primary colour with enough contrast in the light scheme: Tailwind's `blue-700`. */
        configuredPrimaryColor: "#1447e6"
    }
} as const;

function factsOf(name: string): (typeof kits)[keyof typeof kits] {
    if (!(name in kits)) {
        throw new Error(`tests/library.ts does not describe the kit "${name}".`);
    }

    return kits[name as keyof typeof kits];
}

export const library = {
    /** The name of the theme in Keycloak, as in `vite.config.ts`. */
    themeName: "cloudflare-kumo",

    /**
     * Where the first Keycloak of the end-to-end tests listens (the second one on the next
     * port). Each theme of the family has its own, so that their tests can run side by side.
     */
    e2ePort: 18140,

    ...factsOf(kit)
} as const;
