# Configuration

The theme reads environment variables of the Keycloak server, so one jar serves every installation: nothing is
rebuilt to change a colour or a logo. A value that is not understood is ignored and the default applies.

| Variable                     | Values                                                                                   | Default                  |
| ---------------------------- | ---------------------------------------------------------------------------------------- | ------------------------ |
| `LOGIN_THEME_PRIMARY_COLOR`  | A hex colour, `#1447e6` or `#14e`                                                        | Kumo's blue, `#056dff`   |
| `LOGIN_THEME_RADIUS`         | Corner radius of buttons and fields in pixels, `0` to `32`                               | Kumo's radius (8)        |
| `LOGIN_THEME_LOGO_URL`       | `https://...`, `http://...` or a path on the same server (`/...`)                        | The realm's name as text |
| `LOGIN_THEME_LOGO_DARK_URL`  | As above; used in the dark scheme                                                        | `LOGIN_THEME_LOGO_URL`   |
| `LOGIN_THEME_LAYOUT`         | `center` (the form in the middle) or `split` (a picture beside the form on wide screens) | `center`                 |
| `LOGIN_THEME_SIDE_IMAGE_URL` | The picture of the `split` layout, as for the logo                                       | No picture               |
| `LOGIN_THEME_COLOR_SCHEME`   | `auto`, `light` or `dark`                                                                | `auto`                   |

```bash
docker run -p 8080:8080 \
    -e KC_BOOTSTRAP_ADMIN_USERNAME=admin -e KC_BOOTSTRAP_ADMIN_PASSWORD=admin \
    -e LOGIN_THEME_PRIMARY_COLOR='#1447e6' \
    -e LOGIN_THEME_LOGO_URL='https://example.com/logo.svg' \
    -v ./keycloak-theme-for-kc-all-other-versions.jar:/opt/keycloak/providers/keycloak-theme.jar \
    quay.io/keycloak/keycloak:26.8.4 start-dev
```

The logo stands in the top corner of the page, at most 40 px high; its alternative text is the realm's display name.

## Colour and radius

The primary colour fills the main button, colours the links and the focus ring. Checkboxes stay black (white in the dark
scheme) and fields keep their grey ring when they have the focus, as at Cloudflare. The settings become Kumo's CSS
variables on the page:

- `--color-kumo-brand`, the main button, is the colour as it is given, in both schemes. Kumo draws a gloss over it: at
  the top it is mixed with 15 % white.
- The text on the main button is white or nearly black, whichever has more contrast with the primary colour.
- `--text-color-kumo-link` is the colour as it is given in the light scheme. In the dark scheme it is mixed with white, as
  far as needed for a link to be readable on the dark page (4.5:1).
- `--radius-lg`, the corners of buttons, fields, messages and menus, is the radius. Smaller things, such as a checkbox,
  stay at Kumo's 4 or 6 px unless the setting is smaller. `0` makes everything square but radio buttons.

For links the colour is not changed in the light scheme: choose one with a contrast of at least 4.5:1 against white, see
[limits.md](limits.md).

## Colour scheme

With `auto`, in this order:

1. the choice the user made with the switch on the page (kept in the browser's local storage),
2. `dark=true` or `dark=false` in the address of the login page, which an application adds to carry its own
   scheme over (kept for the browser session and removed from the address),
3. the preference of the operating system.

With `light` or `dark` the page has no switch.

```ts
// keycloak-js, in the application
keycloak.login({ ... });                  // system preference
window.location.href = keycloak.createLoginUrl() + "&dark=true";
```

## Texts and languages

The texts are Keycloak's: change them in the realm ("Localization" in the admin console) or with
[custom translations](https://docs.keycloakify.dev/features/i18n) in `src/login/i18n.ts`. The languages offered
are the ones enabled in the realm.
