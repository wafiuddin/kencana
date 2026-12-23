# Moving to Kencana 1.0

The published 0.1.1 entry points and component names carry forward. The package now registers 32 custom elements and includes 27 themes and 61 icons. Existing apps can adopt the additional components, font choices and tools individually.

## Upgrade an application

1. Check the installed version with `npm ls @kaikid/kencana`. Record which entry points, custom tags, CSS and framework adapters the app uses.
2. Install the new version with `npm install @kaikid/kencana@1.0.0` and commit the updated application lockfile. For local evaluation use `npm install /absolute/path/to/kaikid-kencana-1.0.0.tgz` with the archive prepared by the maintainer.
3. Keep existing imports. Import the document styles once and register in the browser before assigning objects and arrays. Use one Kencana version per document. A browser keeps the first registered definition for a tag, so reload the page when switching builds.

```js
import '@kaikid/kencana/css'
import { defineKencana } from '@kaikid/kencana'

defineKencana()
```

4. Check for local components using the new tag names. Review any exhaustive TypeScript records or switches over `KencanaTag`, `ThemeName` and `IconName`. Allow for added values and use names as identifiers. The order of entries can change.
5. If you copied the [Angular directive](angular.md), compare your local file with the version in the archive. `KcSelectValueAccessor` remains an alias of `KcValueAccessor`. Use only one value accessor on a control. Review copied [agent instructions](agents.md) and [templates](templates.md) separately so you preserve local edits.

## Changes by starting version

Read the rows after your current version. You can upgrade directly.

| Version                     | What to check                                                                                                                                                                                                                                                    |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [0.1.1](releases/v0.1.1.md) | Install or refresh the optional cross-agent skill if you use one.                                                                                                                                                                                                |
| [0.2.0](releases/v0.2.0.md) | Check Ketupat, the Anyaman icon and the divider. The additional tags are breadcrumb, dropdown, tooltip, skeleton, drawer and toast. Keep full registration or include all tags you render, including in slots. Check the Popover API for dropdowns and tooltips. |
| [0.3.0](releases/v0.3.0.md) | Date picker, file upload, autocomplete and stepper are opt-in. Autocomplete accepts free text. Use `kc-select` when the value must come from a list. Tables send sort state via `kc-change` and selected string IDs via `kc-selection`.                          |
| [0.4.0](releases/v0.4.0.md) | The editable studio pages use local sample data. Connect your own authentication, storage and booking services for production.                                                                                                                                   |
| [0.5.0](releases/v0.5.0.md) | The [builder](themes.md#theme-builder) exports CSS scoped to one theme and mode. Check specificity when combining it with existing app styles.                                                                                                                   |
| [1.0.0](releases/v1.0.0.md) | Check autocomplete results arriving after typing, tooltip dismissal with Escape and keyboard focus when replacing disabled steps. The same component APIs apply.                                                                                                 |

## Verify before deploying

- Run strict type checks and the production build. In React 19 import registration from `@kaikid/kencana/react` when using JSX types. Configure Vue to recognize the `kc-` prefix. Test SSR with registration delayed and navigate away and back. [Framework checks](compatibility.md) describe the tested versions.
- Compare both modes on wide and narrow screens. Test loading fonts and any app overrides. Use [public CSS variables](themes.md), element properties and documented slots for customization.
- Submit an empty form, correct it, inspect `FormData` and reset. Use actual files to check uploads. File selection is user-controlled. For date-only values keep strings in YYYY-MM-DD format. Check that the app handles Enter inside a text field separately from clicking Submit.
- Operate menus, dialogs and multi-step forms using the keyboard. Repeat with your browser and screen reader. Review the [recorded validation announcements](accessibility.md#screen-reader-findings). If your form sets an error and moves focus together, review the [example for separating the two announcements](accessibility.md#field-validation).
- Deploy the application assets together. To revert, restore the previous dependency manifest, lockfile, adapters and stylesheet imports and redeploy that complete build.

## Compatibility in 1.x

The supported surface is the package export map, the public TypeScript exports and the [documented Web Component API](usage.md#api-guide). This includes registration, tags, attributes, properties, methods, events and their detail types, named slots, form submission semantics, theme names, icon names and public CSS tokens.

| Change                                                                                                     | Version policy |
| ---------------------------------------------------------------------------------------------------------- | -------------- |
| Fix behavior to match documentation, improve focus handling or refine a palette                            | Patch          |
| Add an optional feature, new tag, icon, theme, token, property or event                                    | Minor          |
| Remove or rename a supported API, require a new argument or change a documented event payload incompatibly | Major          |

Prefer the root package or the `/react`, `/tokens` and `/icons` entry points. See [style options](usage.md#styles-tokens-and-server-rendering) for CSS and token JSON. Internal Vue demos, shadow DOM structure, CSS class names inside controls, generated filenames, exact color values, screenshot pixels and story IDs may change. Starter pages and copied integrations are editable examples. Check release notes when updating them.
