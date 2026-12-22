# Kencana roadmap

Kencana brings Malaysian craft to web interfaces. A team should be able to change its frontend framework and keep its colors, typography, icons and interaction patterns.

## Available locally

| Area               | What works today                                                                                                                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Foundations        | Six collections, 26 themes, Suria and Purnama modes, Rumi and Jawi typography, 60 icons and the Bunga Emas mark. CSS, token data and SVG paths can be used independently.                              |
| Browser components | [`@kencana/web`](web/README.md) registers 21 custom elements with no runtime dependencies. They share styles, data, sorting and pagination with the Vue components. React JSX declarations are opt-in. |
| Vue and Nuxt       | [`kencana-vue`](docs/usage.md#vue-controls) keeps existing component names, `v-model`, slots, `useTheme` and server rendering. Existing Vue apps can stay on this package.                             |
| Learning           | The playground starts with Web Components. Storybook renders the Vue components. Both let readers switch example formats, including theme, icon and form snippets.                                     |
| Verification       | [Local checks](docs/maintenance.md#validate-changes) compare both inventories and exercise packed HTML, React and Vue consumers. Separate Angular and Svelte sample apps have passed browser checks.   |

Node runs the build and can read the data on a server. Web Components require a browser DOM. A framework that supports custom elements can use the same package. Each framework and rendering mode still needs its own compatibility checks.

## Next

1. **Repeatable framework tests.** Move the Angular and Svelte sample apps into automated checks alongside HTML, React and Vue. Run them from clean archives in CI. Verify properties, custom events, named slots, form reset and production compilation on each update.
2. **Accessibility and browser coverage.** Exercise keyboard navigation, modal focus return, validation feedback, zoom and reduced motion in Chromium, Firefox and WebKit. Check the shadow DOM controls with screen readers and compare both implementations across the theme gallery.
3. **Server-rendered applications.** Test registration timing, initial HTML, form state and hydration in Next.js, Nuxt and SvelteKit. Document any client-only boundaries. Explore declarative shadow DOM for content that must be visible before JavaScript runs.
4. **Release preparation.** Confirm package names and scope ownership, license, supported versions and release policy. Check each archive, upgrade instructions and size before publishing. GitHub Pages deploys the demos only.

## Later

- Measure what applications load for a single control. Add per-element registration if it materially reduces the bundle.
- Add framework-specific integrations where real applications need them, such as adapters for Angular forms. Keep shared behavior in ordinary TypeScript.
- Extend components, themes and motifs in both packages. Each addition should have an accessible example, a documented inspiration where relevant and a consumer test.

See [Getting started](README.md#install-in-a-web-application) and the [theme guide](docs/themes.md).
