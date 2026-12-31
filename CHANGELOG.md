# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2027-01-01

### Added

- The 38 login pages of Keycloak, drawn with the React components of Kumo 2 in the look of Cloudflare's login page and
  dashboard. No stylesheet of Keycloak's default theme is loaded, and nothing from other servers: Inter and the Phosphor
  icons are in the jar.
- Light and dark colour schemes: the system's preference, a switch on the page, `?dark=true|false` from the
  application, or a scheme fixed by the administrator.
- Settings as environment variables of the Keycloak server: primary colour, corner radius, logo, layout with a
  picture beside the form, colour scheme.
- Marks of Keycloak's built-in identity providers, three buttons in a row.
- Storybook with every state Keycloakify describes for the login pages.
