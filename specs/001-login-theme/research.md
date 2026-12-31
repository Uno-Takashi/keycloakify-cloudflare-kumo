# Research

## What exists (2026-12-31)

- The Keycloakify documentation lists starter themes for shadcn/ui and MUI. A search of GitHub for Keycloak or
  Keycloakify with Kumo or Cloudflare finds no theme.
- `@cloudflare/kumo` had 3.9 million downloads from npm in December 2026. It is MIT licensed, made of React components on
  Base UI, and styled with Tailwind CSS 4.
- Six sister themes exist (Ant Design, Mantine, Bootstrap, Chakra UI, daisyUI, Basecoat), with the pages, the contract and
  the tests this one uses.

## Cloudflare's login page (measured 2026-12-31)

| Part           | Measure                                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------------------- |
| Page           | White, no card; stays light when the system prefers dark                                                 |
| Type           | Inter; 14 px; labels and buttons at weight 500                                                           |
| Header         | 20 px from the top, 54 px high; logo left, language button with globe and caret right                    |
| Column         | 448 px wide with 48 px at each side, so 352 px for the form; 16 px at each side on a phone               |
| Title          | 24 px, weight 600, centred, 24 px above what follows                                                     |
| Providers      | 40 px high, three in a row with 8 px between them; "Continue with SSO" below over the full width         |
| Divider        | Small capitals in grey between two lines                                                                 |
| Fields         | 40 px high, corners of 8 px, a ring of 1 px in black at 10 %; 8 px under the label, 16 px between fields |
| Checkbox       | 16 px, black when checked                                                                                |
| Main button    | 40 px high, blue with a gloss from top to bottom                                                         |
| Under the form | Centred grey text with blue links                                                                        |

The dashboard behind the login was not visited, which would take an account. Its parts were taken from Kumo's
documentation; the pictures in Cloudflare's product documentation show an older design.

## Decisions

- **Classic Keycloakify 11 project, not an extension package.** `npx keycloakify init` can install a theme from
  npm, but that route is built on `@keycloakify/login-ui`, whose README says not to use it yet. A project that
  ejects every page works with the stable API and can be cloned and changed, which is how Keycloakify themes are
  shared today. Reconsider when `login-ui` is announced.
- **A UI contract between pages and library.** 38 pages times seven libraries would be 266 pages to keep
  correct. With the contract there are 38 pages and seven small adapters (26 components each), and a fix to a page is the same
  file in every theme.
- **Kumo's components where they keep Keycloak's data, its classes on plain elements where not.** Kumo's checkbox, radio
  and select draw one element and post another; the ids, the focus and the attributes Keycloak's pages set would be on
  different ones. Kumo exports the classes of its fields (`inputVariants`, `labelVariants`), so the plain ones look the
  same. `docs/limits.md` lists them.
- **The order of the page stays.** Cloudflare shows identity providers before the form. The template is shared by all
  sister themes and has them after it; CSS could swap them for the eye but not for the keyboard.
- **The blue button as it is.** White on it has 3.8:1 to 4.2:1 behind the letters. It is what makes the page Cloudflare's;
  the setting for the primary colour is the way to a darker one. Colours that nobody would recognise the page by
  (warning, danger, disabled) are made readable.
- **Inter in the jar.** The font is a package (`@fontsource-variable/inter`), so the page asks no other server for it.
- **The `hidden` attribute.** Tailwind's reset hides `[hidden]` with `!important`, so a script that shows a
  hidden form with `style.display = "block"` (the passkey page) would do nothing. A rule in a cascade layer
  declared before Tailwind's gives such an element its inline style back (`kits/kumo2/theme.css`).
- **Tailwind scans the kit and the used files of Kumo only** (`source(none)` and two `@source`): a utility class written
  in a page would not be compiled, which keeps pages free of them.
- **Primary colour and radius as Kumo's variables.** Kumo has separate ones for the button and for links, so the button
  keeps the administrator's colour in the dark scheme and only links are lightened.
- **Brand marks from Simple Icons** (CC0) instead of the Font Awesome classes Keycloak sends, which need the
  default theme's stylesheets. Microsoft and LinkedIn are not in that collection and show their name only.
- **Settings as server environment variables**, the mechanism Keycloakify documents; the names are the same in
  every theme of the family (`LOGIN_THEME_*`).
- **Keycloakify's own stories as test data.** They cover 38 pages in many states and are maintained upstream.
- **Positive `tabIndex` values of the default theme are dropped**: the order of the page is the tab order.

## Open

- Whether to show identity providers above the form in every theme of the family, as a setting. That is a change of the
  shared template.
