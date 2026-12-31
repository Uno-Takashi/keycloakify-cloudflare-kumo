/**
 * Arithmetic on the primary colour an administrator sets: Kumo's own brand colour always carries white text and has a
 * lighter blue beside it for links in the dark scheme; another colour needs both chosen for it.
 */
import type { ColorScheme } from "../../src/login/ui-contract";

type Rgb = readonly [red: number, green: number, blue: number];

/** Text on the primary colour: Kumo's white, or the darkest of its greys. */
const lightText: Rgb = [255, 255, 255];
const darkText: Rgb = [10, 10, 10];

/** Kumo's page in the dark scheme, `oklch(17% 0 0)`: links are read on it. */
const darkPage: Rgb = [15, 15, 15];

/** What WCAG 2 level AA asks of text. */
const readable = 4.5;

function parseHex(color: string): Rgb | undefined {
    const digits = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color)?.[1];

    if (digits === undefined) {
        return undefined;
    }

    const full = digits.length === 3 ? [...digits].map(digit => digit + digit).join("") : digits;
    const channel = (start: number) => Number.parseInt(full.slice(start, start + 2), 16);

    return [channel(0), channel(2), channel(4)];
}

function toHex(rgb: Rgb): string {
    return `#${rgb.map(channel => Math.round(channel).toString(16).padStart(2, "0")).join("")}`;
}

/** A channel of sRGB without its gamma curve. */
function linear(channel: number): number {
    const value = channel / 255;

    return value <= 0.040_45 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

/** Relative luminance, as WCAG 2 defines it. */
function luminance([red, green, blue]: Rgb): number {
    return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
}

function contrast(first: Rgb, second: Rgb): number {
    const [darker, lighter] = [luminance(first), luminance(second)].toSorted((a, b) => a - b);

    return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05);
}

/** The colour, mixed with white in steps until it can be read on the dark page. */
function lightenForDarkScheme([red, green, blue]: Rgb): Rgb {
    for (let share = 0; share < 1; share += 0.05) {
        const mix = (channel: number) => channel + (255 - channel) * share;
        const mixed: Rgb = [mix(red), mix(green), mix(blue)];

        if (contrast(mixed, darkPage) >= readable) {
            return mixed;
        }
    }

    return [255, 255, 255];
}

/**
 * Kumo's tokens for a primary colour: the button, the text on it, and links.
 *
 * The button has the administrator's colour in both schemes. Its text is white or nearly black, whichever has more
 * contrast. A link has the colour unchanged in the light scheme; in the dark one it is lightened as far as needed to
 * be read on the dark page.
 */
export function primaryTokens(
    color: string,
    scheme: ColorScheme
): { brand: string; onBrand: string | undefined; link: string } {
    const given = parseHex(color);

    if (given === undefined) {
        // Not a colour this file can calculate with: the text on the button stays white.
        return { brand: color, onBrand: undefined, link: color };
    }

    const text = contrast(given, lightText) >= contrast(given, darkText) ? lightText : darkText;

    return {
        brand: color,
        onBrand: toHex(text),
        link: scheme === "dark" ? toHex(lightenForDarkScheme(given)) : color
    };
}
