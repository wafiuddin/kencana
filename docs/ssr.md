# Server-rendered applications

Render the heading, instructions and Kencana tags on the server. Keep the initial values identical on the server and in the first client render. Load `@kaikid/kencana/css` once. Importing `@kaikid/kencana` in Node is safe. Call `defineKencana()` in the browser when the framework has mounted the view.

Before registration, a `kc-select` is an HTML element with attributes. Its interactive control and its entry in `FormData` appear when it upgrades. If users need to submit a form without JavaScript, serve native controls for that path.

## Framework setup

| Production fixture            | Where to register                                                                                                  | How to keep state in sync                                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Next.js 16 App Router         | Use a Client Component with a ref and `useEffect`. Its markup still renders on the server.                         | Set `.options` and attach a native `kc-change` listener in the effect. Remove it on cleanup.                              |
| Nuxt 4                        | Configure `vue.compilerOptions.isCustomElement` for tags starting with `kc-`. Use `onMounted` with a template ref. | Bind `:value="craft"` to current state, update it with `@kc-change="craft = $event.detail"` and restore it on form reset. |
| SvelteKit 3 with adapter-node | Use `bind:this` and `onMount`.                                                                                     | Set `.options` on the element. Read `event.detail` in `onkc-change` and reset the displayed choice in `onreset`.          |

Use the initial HTML `value` attribute for the reset default. Assign arrays such as `options` as properties. A native form reset restores control defaults. Reset any state mirrored in your framework too.

In the Nuxt fixture, keeping `:value` bound to a fixed initial choice caused Vue to overwrite the edited form value on a re-render. In Next.js, a JSX `onkc-change` prop alone left React state stale on the hydrated element. This is the effect used for the server-rendered select, with `select` from `useRef(null)` and `setCraft` from `useState`.

```jsx
useEffect(() => {
  defineKencana()
  const field = select.current
  field.options = [
    { label: 'Kite making', value: 'wau' },
    { label: 'Batik painting', value: 'batik' },
  ]
  const changed = (event) => setCraft(event.detail)
  field.addEventListener('kc-change', changed)
  return () => field.removeEventListener('kc-change', changed)
}, [])
```

## Content before registration

Keep essential text in ordinary HTML or the light DOM. The SvelteKit fixture also tests a declarative shadow root on a `kc-card` outside the hydrated view. Chromium displays a loading label and slotted content before scripts run. When Kencana registers the card, it rebuilds the shadow tree. The loading label disappears and the light DOM content remains visible. This experiment covers a temporary placeholder. Kencana does not serialize or hydrate the internals of its controls on the server.

## Reproduce the checks

From a Kencana checkout with Node 24, dependencies and Playwright Chromium installed, run the following commands.

```sh
npm run build:package
npm run test:ssr
```

To test a specific archive, use `npm run test:ssr -- ./kencana.tgz`. The runner installs the same archive in three separate temporary apps using the versions in `scripts/ssr/`. It needs npm access or a populated cache. Each app builds for production and serves requests on loopback.

Chromium holds back the client bundles and checks the initial markup for a choice supplied in the URL. It sets a field property before registration, releases the scripts and verifies that the select host survives hydration. It then checks the field value, selection, framework response to edits, form data and reset. Browser errors and hydration warnings fail the check. These fixtures cover an initial page request. They do not test client-side navigation or streaming across suspended form boundaries.
