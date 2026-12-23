# Accessibility and browser checks

The workshop form runs against a clean installation of the npm archive. It uses the same Web Components, shadow DOM and styles as a consumer application. Storybook serves the comparison gallery separately.

## Automated checks

From a checkout with `npm ci` completed, run the following commands.

```sh
npx --no-install playwright install chromium firefox webkit
npm run build:package
npm run build-storybook
npm run test:accessibility
```

The last command packs the existing build. To inspect a release candidate, pass its path with `npm run test:accessibility -- ./kencana.tgz`. Build Storybook from the same checkout so its palette list matches the candidate.

Chromium, Firefox and WebKit run the following checks in Suria and Purnama. The automated page adds a catalogue below the workshop. The test compares every rendered custom element with the packed `tagNames` inventory. Missing entries or unregistered tags fail the test.

| Area            | What the test exercises                                                                                                                                                                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keyboard        | Tab to the required field, toggle the switch with Space and submit with Enter. Follow focus through the modal and back to the opener. Move between tabs with ArrowRight and Home, skipping a disabled tab.                                                      |
| Errors          | Submit an empty name. The example handles the native invalid event, sets the field's error and focuses it. Check the accessible hint, separate error relation and invalid state. Correct the name and verify the hint remains.                                  |
| Shadow DOM      | Run axe on seven page states covering validation, dialog, autocomplete suggestions, tooltip, dropdown menu, drawer and toast. Chromium also checks its accessibility tree for the required and invalid field, checked switch, both modals and inert background. |
| Pickers         | Tab to the date input and check its range. Open the file chooser with Enter and select an in-memory file. Use arrow keys to skip a disabled suggestion, verify active descendant and confirm the choice.                                                        |
| Navigation      | Check the expanded accordion and active step. Verify keyboard movement across disabled steps, arrow key selection in a radio group, table row selection, sort state and pagination focus.                                                                       |
| Overlays        | Inspect the tooltip description on focus, menu keyboard navigation and Escape handling. Verify focus enters and leaves the drawer. Check the toast status and dismiss it by keyboard.                                                                           |
| Motion and size | Emulate reduced motion and check spinner animation and switch transitions. Apply 200% CSS zoom in a 640-pixel viewport. Check that the button doubles in height, the page and dialog avoid horizontal overflow, and the footer action returns focus.            |
| Theme gallery   | For every theme, compare the rendered button, field and hint with the corresponding Storybook tile. Check brand, on-brand, paper, ink, muted text and font family.                                                                                              |

The suite also checks late autocomplete results near the viewport edge, tooltip dismissal while focus is elsewhere and stepper focus after the active step becomes disabled. The interaction tests use Zamrud. The gallery comparison covers computed styles across all themes. It does not measure every contrast pair or compare screenshots.

The browser suite also exercises long button and badge labels in a 320px container, immediate keyboard reopening of a dialog, and form actions when a field shadows a native form method. At twice the default CSS zoom it checks menu, tooltip, drawer and long toast placement. The table test follows a focused checkbox after sorting a scrollable list.

## Field validation

Use the default `error-live="assertive"` when an error needs immediate attention without moving focus, such as a server rejection. The field announces the message through an alert and includes it in the description.

For a form that moves focus to the first invalid field, set `error-live="polite"` before validation. Keep the hint in `aria-describedby` and the error in `aria-errormessage`. A polite live region carries the visible message. This avoids an assertive alert competing with the change in focus. Both settings keep the native control mounted, mark it invalid and update its form validity. Clear the error when corrected.

```html
<kc-text-field name="name" label="Name" required error-live="polite"></kc-text-field>
```

## Screen reader findings

We checked the packed workshop in Nila and Purnama with Orca 46.1 on Ubuntu 24.04. We sent keyboard input to a virtual display and inspected Orca’s speech logs. In both browsers the log included the required field, switch state changes, error and hint, dialog title and buttons, focus returning to Review after Escape, and the When and Where tabs and location text.

| Browser                | Empty submission with `error-live="polite"`                                                                                                     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Firefox 155            | Orca logged “invalid entry: Enter your name” once, followed by the badge hint. With the previous alert and description it repeated the message. |
| Chrome for Testing 153 | Orca logged the error on focus, then repeated “Enter your name” as the live update.                                                             |

Exact repetition depends on the browser and screen reader. The form gives immediate feedback and returns focus without delaying either action. Test the combination used by your audience.

## Hands-on checks

Start the same form on a temporary loopback URL. Add a candidate archive after `--serve` to review a specific build. Press Control-C when finished.

```sh
npm run test:accessibility -- --serve
```

The printed URL serves the original workshop. Append `?catalogue&mode=purnama` to include every control, including the pickers and overlays.

Open the printed URL in Safari with VoiceOver and in Firefox or Chrome with NVDA. Repeat with `?theme=nila&mode=purnama`. In Safari, use Option-Tab if Tab skips buttons. Use the screen reader's interaction mode when testing control keys.

1. Move to **Name**. Listen for the label, required state and badge hint. Toggle **Workshop reminders** and confirm its state is announced.
2. Activate **Review** with an empty name. Confirm focus returns to the field and the error is understandable in context. Enter a name and check that the stale error disappears.
3. Activate **Review** again. Check the dialog title, submitted name, close control and footer action. Confirm the background form is unavailable. Dismiss with Escape and verify focus returns to **Review**. Repeat using **Edit registration**.
4. Navigate **Workshop details**. Check selection and panel announcements when moving from **When** to **Where** and back. Confirm the disabled tab is skipped.
5. Repeat with the browser's own zoom at 200% and 400% and with reduced motion enabled in the operating system. Check visible focus, text wrapping, clipping and whether each action remains reachable.

Record the archive version, operating system, browser and screen reader versions, expected and heard announcements and any issues. The Playwright suite does not run Orca, VoiceOver or NVDA. Speech logs and CSS zoom checks still need follow-up with audible speech and the browser’s own zoom.
