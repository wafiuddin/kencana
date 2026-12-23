# Starter templates

Rumah Seni is a fictional craft studio. Its four example pages share a navigation bar, Malaysian motifs and the Kencana theme controls. They use plain HTML, CSS and JavaScript with Vite. The only application dependency is `@kaikid/kencana`.

| Page       | Try it                                                                                                            | Files                              |
| ---------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Dashboard  | Choose Kuching to recalculate seat totals, then sort the schedule by bookings.                                    | `index.html`, `dashboard.js`       |
| Sign in    | Submit the empty form to see validation, or select **Fill sample** and sign in with the practice profile.         | `sign-in.html`, `sign-in.js`       |
| Settings   | Preview a different palette and Purnama mode. Save the settings, then return to the dashboard.                    | `settings.html`, `settings.js`     |
| Onboarding | Choose Kuching and select two workshops. Remove one, review your visit and switch studios to clear the selection. | `onboarding.html`, `onboarding.js` |

## Copy and run

Use Node 24 and a package version containing the templates. The multi-select onboarding example requires a build newer than 1.0.0. Run these commands from the parent directory for a new project.

```sh
mkdir rumah-seni
cd rumah-seni
npm init -y
npm install @kaikid/kencana
npm install -D vite@8.3.5
cp -R node_modules/@kaikid/kencana/templates/. .
npx vite
```

For an unreleased build, substitute `npm install /path/to/kencana.tgz` for the package install. The copied source belongs to your project. Updating the dependency leaves your edits intact.

Run `npx vite build` to produce four entry points under `dist/`. Use `npx vite preview` to inspect the result locally. Publish the contents of that directory together. All links and asset paths are relative so the examples can live under a subdirectory.

## Adapt the examples

- Change the shared header, keyboard submission handling and theme defaults in `studio.js`. The woven border in `studio.css` combines crossed bands with the package's motifs and palette tokens.
- Replace the sample records in `classes.js`. The dashboard and onboarding read the same list. If you remove a page, remove its navigation link and the corresponding build input in `vite.config.mjs`.
- Onboarding uses `kc-multi-select` with a unique string ID for each class. Read `new FormData(form).getAll('workshop')` to get the selected IDs in order. Full workshops remain visible but disabled. Try Kota Bharu to see one.
- The sign-in screen compares two public sample values in the browser. It sends no credentials and creates no session. Use only the supplied sample details. Replace the demo handler with your application's identity flow before using it for real accounts.
- Settings persist only a palette, mode and visibility preference under `rumah-seni:appearance` in local storage. If storage is blocked, the preview remains available on the current page. Onboarding keeps the draft in memory and makes no reservation.

From the Kencana repository, `npm run test:templates` installs the packed build and copies the templates from that installation. It compiles all four pages, then runs keyboard, interaction, overflow and axe checks in Chromium at 320 and 1280 CSS pixels. Use `npm run test:templates -- ./kencana.tgz` to check a specific archive.
