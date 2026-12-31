import { DirectionProvider } from "@cloudflare/kumo/primitives/direction-provider";
import { useLayoutEffect } from "react";
import type { ThemeRootProps } from "../../src/login/ui-contract";
import { primaryTokens } from "./color";
import "@fontsource-variable/inter/index.css";
import "./theme.css";

/**
 * Kumo's theme is a set of CSS variables on `<html>`, and its dark scheme the attribute `data-mode="dark"` there.
 *
 * Kumo's styles follow the `dir` attribute the template sets on `<html>`; the keys and the place of its menus follow
 * the provider.
 */
export function ThemeRoot(props: ThemeRootProps) {
    const { settings, scheme, direction, children } = props;

    const { primaryColor, radius } = settings;

    useLayoutEffect(() => {
        const root = document.documentElement;

        root.dataset["mode"] = scheme;

        return () => {
            delete root.dataset["mode"];
        };
    }, [scheme]);

    useLayoutEffect(() => {
        const variables: Record<string, string | undefined> = {};

        if (primaryColor !== undefined) {
            const { brand, onBrand, link } = primaryTokens(primaryColor, scheme);

            // The main button and every focus ring.
            variables["--color-kumo-brand"] = brand;
            variables["--kc-on-brand"] = onBrand;
            variables["--text-color-kumo-link"] = link;
        }

        if (radius !== undefined) {
            // Kumo rounds buttons and fields of the size used here with `lg`; what is smaller stays less round.
            variables["--radius-lg"] = `${radius}px`;
            variables["--radius-md"] = `${Math.min(radius, 6)}px`;
            variables["--radius-sm"] = `${Math.min(radius, 4)}px`;
        }

        const { style } = document.documentElement;

        for (const [name, value] of Object.entries(variables)) {
            if (value !== undefined) {
                style.setProperty(name, value);
            }
        }

        return () => {
            for (const name of Object.keys(variables)) {
                style.removeProperty(name);
            }
        };
    }, [primaryColor, radius, scheme]);

    return <DirectionProvider direction={direction}>{children}</DirectionProvider>;
}
