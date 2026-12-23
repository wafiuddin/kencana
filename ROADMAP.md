# Kencana roadmap

Kencana brings Malaysian craft to web interfaces. A team should be able to change its frontend framework and keep its colors, typography, icons and interaction patterns.

## In this checkout

| Area           | What works                                                                                                                                                |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Foundations    | Six collections and 27 themes in Suria and Purnama, Rumi and Jawi typography, and 61 icons. The demos use the reserved Bunga Emas logo.                   |
| Web Components | [One package](docs/usage.md) registers 32 custom elements without runtime dependencies. React JSX declarations are opt-in.                                |
| Demos          | The playground and Storybook share examples and independent theme and mode controls. Vue stays internal to the demos.                                     |
| Agent skill    | [use-kencana](docs/agents.md) is available through the Skills CLI and as a portable Markdown file in the package.                                         |
| npm releases   | [Version tags](docs/maintenance.md#publish-a-stable-release) trigger archive checks, trusted publishing with provenance and public download verification. |

Check the [release notes](https://github.com/wafiuddin/kencana/tree/main/docs/releases) for the features in an installed version.

## After 1.0.0

### Playground and Storybook accessibility

The playground keeps navigation, spacing samples and color values readable with enlarged text. The Color palette and Typography shortcuts move keyboard focus to the selected section. Storybook checks every component Docs page at 320px with the example code closed and open.

The [browser checks](docs/compatibility.md#playground-and-storybook) cover the standalone playground separately so changes to the shared examples also exercise direct links and browser history.

## Compatibility and design milestones

| Milestone              | Implementation and verification                                                                                                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework tests        | [Four production clients](docs/compatibility.md#client-applications) exercise properties, custom events, named slots, submission and reset. The compatibility workflow tests one archive on pull requests and pushes to `main`. |
| Accessibility          | [Keyboard, focus, validation, reduced motion and zoom checks](docs/accessibility.md) run in Chromium, Firefox and WebKit. Each browser compares the installed controls with all 54 Storybook theme and mode combinations.       |
| Server rendering       | [Next.js, Nuxt and SvelteKit](docs/ssr.md) test initial HTML, registration, hydration, delayed content and navigation. A SvelteKit example explores a declarative shadow root for temporary content.                            |
| Bundle size            | [Individual registration](docs/usage.md#register-individual-elements) lets bundlers remove unused code. A one-button production build checks JavaScript, CSS and font budgets and checks the selected element in Chromium.      |
| Framework integrations | An optional [Angular value accessor](docs/angular.md) connects the form fields to reactive and template-driven forms. Shared behavior stays in the Web Component.                                                               |
| Design expansion       | The [Ketupat theme](docs/themes.md#pusaka--the-family-home) adds woven palm colors and a playground scene. A new `kc-divider` separator accepts a motif, including the `anyaman` basket icon.                                   |

## Release milestones

Each milestone describes a local source version. A [tagged release](https://github.com/wafiuddin/kencana/releases) and the corresponding npm archive establish availability. See the [1.x compatibility policy](docs/migration.md#compatibility-in-1x) and [recorded accessibility limitations](docs/accessibility.md#screen-reader-findings).

| Version                          | Scope                                                                                                                 |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [0.2.0](docs/releases/v0.2.0.md) | Compatibility checks, optional styles, Angular forms, breadcrumbs, dropdowns, drawers, skeletons, toasts and tooltips |
| [0.3.0](docs/releases/v0.3.0.md) | Date and file inputs, autocomplete, stepper and advanced data tables                                                  |
| [0.4.0](docs/releases/v0.4.0.md) | Application templates for a dashboard, sign-in, settings and onboarding                                               |
| [0.5.0](docs/releases/v0.5.0.md) | Theme builder and visual regression tests                                                                             |
| [1.0.0](docs/releases/v1.0.0.md) | Stable public API, migration guide and accessibility validation                                                       |
