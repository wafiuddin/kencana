# Kencana roadmap

Kencana brings Malaysian craft to web interfaces. A team should be able to change its frontend framework and keep its colors, typography, icons and interaction patterns.

## Available now

| Area           | What works today                                                                                                                                                                          |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Foundations    | Six collections, 26 themes, Suria and Purnama modes, Rumi and Jawi typography, 60 icons. The demos use the reserved Bunga Emas logo.                                                      |
| Web Components | [`@kaikid/kencana`](docs/usage.md) is the single package. It registers 21 custom elements with no runtime dependencies. React JSX declarations are opt-in.                                |
| Theme controls | Choose a theme and a mode independently. The same names work in the package, playground and Storybook.                                                                                    |
| Learning       | The playground and Storybook share Web Component examples. Vue is internal to the demos.                                                                                                  |
| Agent skill    | [use-kencana](docs/agents.md) is available through the Skills CLI and as a portable Markdown file bundled with the package.                                                               |
| npm releases   | [Version tags](docs/maintenance.md#publish-a-stable-release) trigger archive checks, trusted publishing with provenance and public download verification.                                 |
| Verification   | [Local checks](docs/maintenance.md#validate-changes) cover the component inventory and a clean install in HTML and React. Angular and Svelte sample apps have also passed browser checks. |

Node runs the build and can read the data on a server. Web Components require a browser DOM. A framework that supports custom elements can use the same package. Each framework and rendering mode still needs its own compatibility checks.

## Next

1. **Repeatable framework tests.** Move the Angular and Svelte sample apps into automated checks alongside HTML and React. Run them from clean archives in CI. Verify properties, custom events, named slots, form reset and production compilation on each update.
2. **Accessibility and browser coverage.** Exercise keyboard navigation, modal focus return, validation feedback, zoom and reduced motion in Chromium, Firefox and WebKit. Check the shadow DOM controls with screen readers and compare the package with the demos across the theme gallery.
3. **Server-rendered applications.** Test registration timing, initial HTML, form state and hydration in Next.js, Nuxt and SvelteKit. Document any client-only boundaries. Explore declarative shadow DOM for content that must be visible before JavaScript runs.

## Later

- Measure what applications load for a single control. Add per-element registration if it materially reduces the bundle.
- Add framework-specific integrations where real applications need them, such as adapters for Angular forms. Keep shared behavior in ordinary TypeScript.
- Extend components, themes and motifs in the package and demos. Each addition should have an accessible example, a documented inspiration where relevant and a consumer test.

See [Getting started](README.md#install-in-a-web-application) and the [theme guide](docs/themes.md).
