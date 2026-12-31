/**
 * What only the Kumo kit does: its theme variables on `<html>`, the names it gives to Kumo's controls, and the keys of
 * its language menu. The file has no counterpart in the sister themes; what every kit must do is in
 * `ui-contract.test.tsx`.
 */
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { readThemeSettings } from "../../src/login/settings";
import { primaryTokens } from "./color";
import { Button, Checkbox, Field, LocaleMenu, PasswordInput, Textarea, TextInput, ThemeRoot } from "./index";

describe("primary colour", () => {
    test("is the administrator's on the button, with the text that reads best on it", () => {
        expect(primaryTokens("#1447e6", "light")).toEqual({
            brand: "#1447e6",
            onBrand: "#ffffff",
            link: "#1447e6"
        });
        expect(primaryTokens("#fde047", "light")).toEqual({
            brand: "#fde047",
            onBrand: "#0a0a0a",
            link: "#fde047"
        });
    });

    test("is lightened in the dark scheme until a link can be read on the dark page, but not on the button", () => {
        const { brand, onBrand, link } = primaryTokens("#1447e6", "dark");

        expect({ brand, onBrand }).toEqual({ brand: "#1447e6", onBrand: "#ffffff" });
        // #1447e6 has 2.8:1 against the page (#0f0f0f).
        expect(link).toBe("#4f75ec");
        // Light enough as it is.
        expect(primaryTokens("#fde047", "dark").link).toBe("#fde047");
    });

    test("is passed on unchanged when it is not a hex colour", () => {
        expect(primaryTokens("rebeccapurple", "dark")).toEqual({
            brand: "rebeccapurple",
            onBrand: undefined,
            link: "rebeccapurple"
        });
    });
});

describe("ThemeRoot", () => {
    const root = document.documentElement;

    test("sets Kumo's scheme and variables on <html>, and takes them away again", () => {
        const settings = readThemeSettings({
            LOGIN_THEME_PRIMARY_COLOR: "#1447e6",
            LOGIN_THEME_RADIUS: "16"
        });

        const { rerender, unmount } = render(
            <ThemeRoot settings={settings} scheme="dark" direction="ltr">
                page
            </ThemeRoot>
        );

        expect(root.dataset["mode"]).toBe("dark");
        expect(root.style.getPropertyValue("--color-kumo-brand")).toBe("#1447e6");
        expect(root.style.getPropertyValue("--kc-on-brand")).toBe("#ffffff");
        expect(root.style.getPropertyValue("--text-color-kumo-link")).toBe("#4f75ec");
        expect(root.style.getPropertyValue("--radius-lg")).toBe("16px");
        // Small things, such as a checkbox, do not become circles.
        expect(root.style.getPropertyValue("--radius-sm")).toBe("4px");

        rerender(
            <ThemeRoot settings={settings} scheme="light" direction="ltr">
                page
            </ThemeRoot>
        );

        expect(root.dataset["mode"]).toBe("light");
        expect(root.style.getPropertyValue("--text-color-kumo-link")).toBe("#1447e6");

        unmount();

        expect(root.dataset["mode"]).toBeUndefined();
        expect(root.style.getPropertyValue("--color-kumo-brand")).toBe("");
        expect(root.style.getPropertyValue("--radius-lg")).toBe("");
    });

    test("leaves Kumo's own values alone without settings, and makes corners square for 0", () => {
        const { rerender } = render(
            <ThemeRoot settings={readThemeSettings({})} scheme="light" direction="ltr">
                page
            </ThemeRoot>
        );

        expect(root.getAttribute("style") ?? "").toBe("");

        rerender(
            <ThemeRoot
                settings={readThemeSettings({ LOGIN_THEME_RADIUS: "0" })}
                scheme="light"
                direction="ltr"
            >
                page
            </ThemeRoot>
        );

        expect(root.style.getPropertyValue("--radius-lg")).toBe("0px");
        expect(root.style.getPropertyValue("--radius-sm")).toBe("0px");
    });
});

describe("Kumo's components", () => {
    test("are told the name of the field around them, and do not warn in the visitor's console", () => {
        const warn = vi.spyOn(console, "warn");
        const error = vi.spyOn(console, "error");

        render(
            <>
                <Field htmlFor="username" label="Username" required>
                    <TextInput id="username" name="username" />
                </Field>
                <Field htmlFor="password" label="Password">
                    <PasswordInput id="password" name="password" showLabel="Show" hideLabel="Hide" />
                </Field>
                <Field htmlFor="about" label="About you">
                    <Textarea id="about" name="about" />
                </Field>
                <TextInput name="code" aria-label="Code" />
            </>
        );

        expect(screen.getByRole("textbox", { name: "Username" }).id).toBe("username");
        expect(screen.getByLabelText("Password", { selector: "input" }).id).toBe("password");
        expect(screen.getByRole("textbox", { name: "About you" }).id).toBe("about");
        expect(screen.getByRole("textbox", { name: "Code" })).toHaveProperty("name", "code");
        expect(warn).not.toHaveBeenCalled();
        expect(error).not.toHaveBeenCalled();
    });

    test("keep the ids Keycloak's scripts look for on the element with the focus", async () => {
        render(
            <>
                <Checkbox id="rememberMe" name="rememberMe">
                    Remember me
                </Checkbox>
                <Button id="kc-login" type="submit" variant="primary">
                    Sign In
                </Button>
            </>
        );

        await userEvent.tab();
        expect(document.activeElement?.id).toBe("rememberMe");
        await userEvent.keyboard(" ");
        expect(screen.getByRole<HTMLInputElement>("checkbox").checked).toBe(true);

        await userEvent.tab();
        expect(document.activeElement?.id).toBe("kc-login");
    });
});

function renderMenu(): HTMLElement {
    render(
        <LocaleMenu
            label="Languages"
            current={{ languageTag: "en", label: "English" }}
            languages={[
                { languageTag: "de", label: "Deutsch", href: "/login?kc_locale=de" },
                { languageTag: "en", label: "English", href: "/login?kc_locale=en" },
                { languageTag: "ja", label: "日本語", href: "/login?kc_locale=ja" }
            ]}
        />
    );

    return screen.getByRole("button", { name: "Languages: English" });
}

/** The menu moves the focus a moment after the key. */
async function expectFocus(id: string): Promise<void> {
    await waitFor(() => expect(document.activeElement?.id).toBe(id));
}

describe("LocaleMenu with the keyboard", () => {
    test("arrow keys open the menu and move through it; Escape gives the focus back", async () => {
        const trigger = renderMenu();

        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        expect(trigger.getAttribute("aria-haspopup")).toBe("menu");

        trigger.focus();
        await userEvent.keyboard("{ArrowDown}");

        await expectFocus("language-1");
        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        // Beside the button, not at the end of <body>.
        expect(trigger.parentElement?.contains(screen.getByRole("menu"))).toBe(true);

        await userEvent.keyboard("{ArrowDown}");
        await expectFocus("language-2");
        expect(document.activeElement?.getAttribute("aria-current")).toBe("true");

        await userEvent.keyboard("{End}");
        await expectFocus("language-3");

        await userEvent.keyboard("{Home}");
        await expectFocus("language-1");

        await userEvent.keyboard("e");
        await expectFocus("language-2");

        await userEvent.keyboard("{Escape}");

        await expectFocus("kc-current-locale-link");
        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    });

    test("the up arrow opens it at the last language; a click elsewhere closes it", async () => {
        const trigger = renderMenu();

        trigger.focus();
        await userEvent.keyboard("{ArrowUp}");
        await expectFocus("language-3");

        await userEvent.click(document.body);
        await waitFor(() => expect(trigger.getAttribute("aria-expanded")).toBe("false"));
    });
});
