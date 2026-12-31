# keycloakify-cloudflare-kumo

A login theme for [Keycloak](https://www.keycloak.org/) in the look of Cloudflare's login page and dashboard, built with
[Kumo](https://github.com/cloudflare/kumo), Cloudflare's design system, and [Keycloakify](https://www.keycloakify.dev/).

All 38 pages a user can meet while signing in — login, registration, password reset, one-time codes, passkeys,
consent, account linking — are drawn with the React components of Kumo 2. No stylesheet of Keycloak's default theme is
loaded, and nothing comes from other servers: the font Inter and the icons are in the jar (only reCAPTCHA, if your
realm uses it, comes from Google). Works in Chrome, Firefox and
Safari.

| Light                                                                                       | Dark, with an error                                                                     |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| ![The login page in the light scheme, with identity providers](docs/images/login-light.png) | ![The login page in the dark scheme, with a wrong password](docs/images/login-dark.png) |

| Split layout with a picture and another primary colour                       | On a phone                                                              |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| ![The login form on the left, a picture on the right](docs/images/split.png) | ![The registration page at phone width](docs/images/register-phone.png) |

- **The measures of the original.** A white page without a card, a column of 448 px, controls of 40 px with the blue
  button of Cloudflare's login; identity providers three in a row; the dashboard's tables and messages on the other
  pages. [docs/limits.md](docs/limits.md) lists what is different.
- **Keycloak stays Keycloak.** Every page posts the same data, with the same element ids, as the default theme;
  an automated test compares each page with it.
- **Light and dark**, following the system, a switch on the page, or the application (`&dark=true`).
- **Configured with environment variables** of the Keycloak server: colour, radius, logo, layout. No rebuild.
- **Accessible**: every control has a name, works with the keyboard, and reports errors in text.
- **In Keycloak's languages**, right-to-left included.

## Use it

1. Build the jar (Node.js 22 or later, pnpm, Java and Maven):

    ```bash
    pnpm install
    pnpm build-keycloak-theme
    ```

2. Copy `dist_keycloak/keycloak-theme-for-kc-all-other-versions.jar` (Keycloak 26 and later; for 22 to 25 take
   `keycloak-theme-for-kc-22-to-25.jar`) into `/opt/keycloak/providers/` and restart Keycloak.
3. In the admin console: _Realm settings → Themes → Login theme → `cloudflare-kumo`_.

[docs/versioning.md](docs/versioning.md) says which major versions of Kumo and Keycloak a release supports.

See [docs/configuration.md](docs/configuration.md) for the settings and [docs/limits.md](docs/limits.md) for
what is not covered.

## Make it yours

Needs Node.js 22 or later and pnpm; the jar also needs Java and Maven.

```bash
pnpm install
pnpm dev                  # one page from mocked data: http://localhost:5173/?page=register.ftl
pnpm storybook            # every state of every page
pnpm check                # types, lint, format, unit tests
pnpm build-keycloak-theme # the jars, in dist_keycloak/
pnpm test:e2e             # the jar in a real Keycloak (needs Docker)
```

Pages live in `src/login/pages/` and only use the components of `kits/kumo2/`, which is the one place that
knows Kumo and Tailwind CSS. To change the look, change the kit; to change a page, change the page.
[docs/development.md](docs/development.md) explains the structure and the checks.

## Other component libraries

The same login theme, with the same settings, in the look of:

- [Ant Design](https://github.com/Uno-Takashi/keycloakify-antd)
- [Mantine](https://github.com/Uno-Takashi/keycloakify-mantine)
- [Bootstrap](https://github.com/Uno-Takashi/keycloakify-bootstrap)
- [Chakra UI](https://github.com/Uno-Takashi/keycloakify-chakra)
- [daisyUI](https://github.com/Uno-Takashi/keycloakify-daisyui)
- [Basecoat](https://github.com/Uno-Takashi/keycloakify-basecoat)

The same look for the Django admin:
[django-cloudflare-kumo-admin](https://github.com/Uno-Takashi/django-cloudflare-kumo-admin).

## Licence

[MIT](LICENSE). Kumo is MIT licensed as well, and Inter is under the SIL Open Font License; the jar contains the licences
of everything in it. Brand marks of identity providers come from [Simple Icons](https://simpleicons.org/) (CC0) and
belong to their owners.

This project is not affiliated with, endorsed by or supported by Cloudflare or the Keycloak project. "Cloudflare" and
"Kumo" name the design that it follows and the library that it takes it from. It contains no logo of Cloudflare.
