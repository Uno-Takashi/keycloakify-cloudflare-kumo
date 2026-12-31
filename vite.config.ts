import { appendFileSync, readdirSync, readFileSync, realpathSync } from "node:fs";
import { join } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig, type Plugin } from "vite";
import { kit, kitAlias } from "./kits/kit.ts";
import { settingNames } from "./src/login/settings.ts";

const licences = "third-party-licenses.md";

/**
 * The folder of an installed package. `a > b` is the package `b` that `a` depends on: pnpm puts it beside `a`.
 */
function locate(path: string): string {
    let folder = join(import.meta.dirname, "kits", kit, "node_modules");
    let root = "";

    for (const name of path.split(" > ")) {
        root = realpathSync(join(folder, name));
        folder = root.slice(0, -name.length);
    }

    return root;
}

/**
 * Vite lists the packages it sees in the JavaScript. It does not see what Tailwind compiles into the stylesheet, nor
 * the packages that Kumo carries inside its own files.
 */
function furtherLicences(packages: string[]): Plugin {
    return {
        name: "further-licences",
        apply: "build",
        writeBundle({ dir = "dist" }) {
            for (const path of packages) {
                const root = locate(path);
                const { name, version, license } = JSON.parse(
                    readFileSync(join(root, "package.json"), "utf8")
                ) as { name: string; version: string; license: string };
                const file = readdirSync(root).find(entry => /^licen[cs]e/i.test(entry));

                if (file === undefined) {
                    throw new Error(`${name} comes without a licence file.`);
                }

                const text = readFileSync(join(root, file), "utf8").trim();

                appendFileSync(join(dir, licences), `\n## ${name} - ${version} (${license})\n\n${text}\n`);
            }
        }
    };
}

// https://vite.dev/config/
export default defineConfig({
    resolve: { alias: kitAlias },
    // The jar contains other people's code: their licences go with it.
    build: { license: { fileName: licences } },
    plugins: [
        react(),
        // Kumo is written for Tailwind CSS: the kit's `theme.css` is compiled by it.
        tailwindcss(),
        furtherLicences([
            "tailwindcss",
            "@cloudflare/kumo > cn",
            "@cloudflare/kumo > @base-ui/react",
            "@cloudflare/kumo > @base-ui/react > @base-ui/utils",
            "@cloudflare/kumo > @base-ui/react > @floating-ui/react-dom",
            "@cloudflare/kumo > @base-ui/react > @floating-ui/utils",
            "@cloudflare/kumo > @base-ui/react > @floating-ui/react-dom > @floating-ui/dom",
            "@cloudflare/kumo > @base-ui/react > @floating-ui/react-dom > @floating-ui/dom > @floating-ui/core"
        ]),
        keycloakify({
            themeName: "cloudflare-kumo",
            accountThemeImplementation: "none",
            // Keycloak passes these environment variables of the server to the theme.
            environmentVariables: settingNames.map(name => ({ name, default: "" }))
        })
    ]
});
