# Implementation Plan: Cloudflare Kumo login theme

**Branch**: `001-login-theme` | **Date**: 2026-12-31 | **Spec**: [spec.md](spec.md)

## Summary

A Keycloakify 11 project in which every login page is rewritten against a small UI contract, and the contract is
implemented with Kumo 2.22 on Tailwind CSS 4. Parity with Keycloakify's default pages is tested from
Keycloakify's own stories; behaviour is tested in a real Keycloak in three browsers.

## Technical Context

- **Language**: TypeScript 7, React 19
- **Dependencies**: Keycloakify 11.16, Kumo 2.22, Tailwind CSS 4.3, Phosphor Icons 2.1, Inter 6, Simple Icons 16
- **Build**: Vite 8, pnpm 12; the jar is packed by Keycloakify with Maven
- **Checks**: oxlint 1.99, oxfmt 0.84, Vitest 5 (jsdom), Playwright 1.66 with axe, Storybook 11
- **Target**: Keycloak 26.8, and 22 to 25 with a second jar; Chromium, Firefox, WebKit
- **Constraints**: no stylesheet of the default theme; forms posted by the browser; no ESLint, no Prettier

## Constitution Check

| Principle                         | How the plan meets it                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------ |
| I. Keycloak stays Keycloak        | `tests/unit/parity.test.tsx` over all 138 stories                                          |
| II. One door to the library       | `tests/unit/architecture.test.ts`; `uiKit: UiKit`                                          |
| III. Kumo first                   | Kumo's components and CSS variables; utilities and custom CSS only in `kits/`              |
| IV. Proven, not claimed           | `tests/e2e`, `docs/compatibility.md`                                                       |
| V. Usable by everyone             | contract tests for names and keyboard; axe in the e2e tests; `docs/limits.md` for contrast |
| VI. Configured without rebuilding | `settings.ts`, `tests/unit/settings.test.ts`, `tests/e2e/settings.spec.ts`                 |

## Structure

See [docs/development.md](../../docs/development.md). Contracts: [page-porting.md](contracts/page-porting.md)
(pages) and [ui-kit.md](contracts/ui-kit.md) (the library).

## Phases

1. **Study**: the measures of Cloudflare's login page in light, dark and at phone width; Kumo's components and tokens.
2. **Kit**: the pages, the template and the tests are those of the sister themes, unchanged; the 26 components of the
   contract are written with Kumo.
3. **Proof**: contract, parity and architecture tests; jar; end-to-end tests; axe.
4. **Look**: pictures of every story, light and dark, phone width, beside pictures of the original; fix what is seen.
5. **Hand-over**: documentation, limits, pictures.

## Risks

- `@keycloakify/login-ui` may replace the page API of Keycloakify 11. The pages are then ported once more; the
  kit and the tests stay.
- Kumo is young and changes often: a component can move to other markup in a minor version. The parity and contract tests
  see what matters to Keycloak, the pictures what matters to the eye.
- Cloudflare changes its login page. The theme follows the one of 2026-12-31.
- Kumo brings Base UI, for menus, fields and tooltips: the script of a page is larger than in a theme made of CSS classes.
