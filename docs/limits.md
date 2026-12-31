# Limits

What the theme does not do, and what was decided on purpose.

## Differences from Cloudflare's login page

The page was compared with <https://dash.cloudflare.com/login> as it was on 2026-12-31, by its measures and by pictures.

- **The form comes first, the identity providers after it.** Cloudflare has them the other way round. The order of the
  page belongs to Keycloak's template and is the same in every theme of this family; turning it round with CSS alone
  would leave the keyboard jumping upwards.
- **There is a dark scheme.** Cloudflare's login page is light whatever the system prefers. The dark colours are those of
  Kumo, as on the dashboard. `LOGIN_THEME_COLOR_SCHEME=light` gives the original.
- **Marks of identity providers have the colour of the text**; Google's is coloured at Cloudflare.
- **Links are underlined everywhere.** "Sign up" is not at Cloudflare, where only its colour tells it from the grey text
  before it.
- **The top corner holds the realm's name or logo** instead of Cloudflare's logo, and the switch for the colour scheme
  instead of "Sign up", which stands under the form.
- The title, the texts and the "Remember me" and "Forgot Password?" line are Keycloak's.

Pages that Cloudflare does not have, or shows only to its customers, follow Kumo's documentation: messages are its
banner, records its table on a card, lists of choices its buttons.

## Colour contrast

Kumo's colours have the contrast WCAG 2 level AA asks for text (4.5:1) on almost everything these pages show. axe reports
no contrast violation on any page in either scheme, and the end-to-end tests check the pages with contrast included.
But axe cannot judge text on a gradient, and leaves the main button out:

- **The main button, light scheme.** White on Kumo's blue has 3.8:1 at the top of the letters and 4.2:1 at their foot. It is
  the button of Cloudflare's own page and is kept. In the dark scheme it has 4.7:1 or more. Where AA is required, set a
  darker colour: with `LOGIN_THEME_PRIMARY_COLOR=#1447e6` it is 4.8:1 or more all over the button.
- **Your primary colour, light scheme.** `LOGIN_THEME_PRIMARY_COLOR` is used as it is given for links on the white page.
  Choose a colour with at least 4.5:1 against white; `#1447e6` has 6.8:1, and is tested. In the dark scheme the theme
  lightens the colour of links itself, see [configuration.md](configuration.md).
- **Frames of fields and checkboxes** are the hairlines of the original, about 1.2:1 against the page. WCAG 1.4.11 asks for
  3:1 where a frame is all that shows a control.

Three colours of Kumo are changed, because their text could not be read well enough:

- The text of a warning is a little darker in the light scheme (5.3:1 on its banner instead of 4:1).
- The danger button ("Confirm deletion") is red 600 instead of red 500 (about 4.5:1 or more instead of 3.8:1 at most).
- The value of a disabled field has the grey of secondary text instead of one of 1.4:1.

## Where a component of Kumo is not used

Most of the page is Kumo's own React components: buttons, links, inputs, the input group, the text area, the dropdown menu,
banners, labels, texts, the table, the card and the loader. In these places the theme writes plain elements with the
classes of Kumo's component, so that they look the same:

- **Checkbox and radio.** Kumo's are a `<span>` with the role and a hidden input beside it that has the `id`. Keycloak's
  scripts and tests, and the focus, would meet two different elements. Kumo's radios also need a group component around
  them, while Keycloak's belong together by their `name`.
- **Select.** Kumo's passes `aria-describedby`, `aria-invalid` and `data-` attributes to a part that is not drawn, and has no
  list box for several values. The browser's own select has all of that, and the phone's own picker.
- **Field.** Kumo's gives the control, the description and the error ids of its own; Keycloak and its tests look for
  `input-error-...`.
- **Code block.** Kumo's takes no `id`.

Other differences from Kumo's defaults: the open language menu stays in the header instead of at the end of the page; a
link breaks across lines; filled buttons show the focus with an outline at a distance, because Kumo's ring is a darker
shade of the button itself; text in fields is 16 px on touch screens, where Safari would zoom into the page otherwise.

While the language menu is open, axe reports `aria-hidden-focus`: Base UI, on which Kumo is built, puts invisible
elements around a menu that catch the focus and pass it on. They cannot be switched off.

## Browsers

Tailwind CSS 4, with which Kumo is written, needs Safari 16.4, Chrome 111 or Firefox 128, or later. Older browsers are
not supported.

## Not included

- The account console, the admin console and e-mails. They keep Keycloak's own look.
- Marks of identity providers that are not in Simple Icons (Microsoft, LinkedIn) or that the theme does not know:
  the button shows the provider's name only.
- Custom pages added by Keycloak extensions. See "Styling a custom page" in Keycloakify's documentation.

## Differences from Keycloakify's default pages

- Positive `tabindex` values are gone: the tab order is the order on the page.
- The consent page shows the links to the client's terms and privacy policy, as Keycloak's own template does
  (Keycloakify's page prints the policy's address as text instead).
- The screen-reader text "Warning alert:" on the recovery codes page, an English text that is not one of
  Keycloak's messages, is not shown; the alert is announced by its role.
- Element ids that only held PatternFly's layout together are gone: `kc-header`, `kc-content-wrapper`,
  `kc-form-wrapper`, `kc-locale-wrapper`, `kc-locale-dropdown`, `language-switch1`, `kc-registration-container`
  and `kc-form-options` on pages where it was empty.

## Not tried

A real phone, real Safari (WebKit is tested through Playwright), a screen reader, Windows contrast themes (the page was looked at
with Chromium's emulation of them), Keycloak versions other than the ones in [compatibility.md](compatibility.md), reCAPTCHA with a real key, a real
passkey.
