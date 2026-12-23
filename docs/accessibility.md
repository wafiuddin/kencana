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

Chromium, Firefox and WebKit run the following checks in Suria and Purnama. The automated page adds a catalogue below the workshop. The test compares every rendered custom element with the combined `tagNames` and `plusTagNames` inventories. Missing entries or unregistered tags fail the test.

| Area            | What the test exercises                                                                                                                                                                                                                                                                                                                 |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keyboard        | Tab to the required field, toggle the switch with Space and submit with Enter. Follow focus through the modal and back to the opener. Move between tabs with ArrowRight and Home, skipping a disabled tab.                                                                                                                              |
| Errors          | Submit from Review and from the empty Name field. Check focus, the persistent hint, the live error and form validity. Correct the value before a pending message appears and verify it stays cleared.                                                                                                                                   |
| Shadow DOM      | Run axe on fourteen states covering validation, dialog, calendar, year grid, time picker, autocomplete, multi-select, tooltip, dropdown menu, drawer, toast, speed dial, popover and workshop kit. Chromium also checks its accessibility tree for the required and invalid field, checked switch, dialog, drawer and inert background. |
| Charts and chat | Inspect a graph node’s accessible description, select it by keyboard and send a chat reply with Enter. Verify the draft clears, the named log updates and the optional empty-state motif renders.                                                                                                                                       |
| Pickers         | Type a date and check its limits. Press Alt+Down to open the grid. Browse years, choose a day and cancel a change. Exercise hour and minute limits and confirm or clear a time. Open the file chooser with Enter. Skip a disabled suggestion and confirm a choice.                                                                      |
| Visit form      | Move the highlight while retaining a previous selection. Remove choices by keyboard and check focus. Increase a quantity with Space and correct an end date that precedes the start.                                                                                                                                                    |
| Navigation      | Check the expanded accordion and active step. Verify keyboard movement across disabled steps, arrow key selection in a radio group, table row selection, sort state and pagination focus.                                                                                                                                               |
| Overlays        | Inspect the tooltip description on focus, menu keyboard navigation and Escape handling. Verify focus enters and leaves the drawer. Check the toast status and dismiss it by keyboard.                                                                                                                                                   |
| Workshop kit    | Move across a menubar, open a speed dial, follow a popover link by keyboard and change the selected view. Set a rating, adjust a slider, transfer supplies and verify form entries, reset and tree selection.                                                                                                                           |
| Motion and size | Emulate reduced motion and check the skeleton, spinner and switch. Apply 200% CSS zoom in a 640-pixel viewport. Check that the button doubles in height, the page and dialog avoid horizontal overflow, and the footer action returns focus.                                                                                            |
| Theme gallery   | For every theme, compare the rendered button, field and hint with the corresponding Storybook tile. Check brand, on-brand, paper, ink, muted text and font family.                                                                                                                                                                      |

The suite also checks late autocomplete results near the viewport edge, tooltip dismissal while focus is elsewhere and stepper focus after the active step becomes disabled. The interaction tests use Zamrud. The gallery comparison covers computed styles across all themes. It does not measure every contrast pair or compare screenshots.

The browser suite also exercises long button and badge labels in a 320px container, immediate keyboard reopening of a dialog, and form actions when a field shadows a native form method. At twice the default CSS zoom it checks menu, tooltip, drawer and long toast placement. The table test follows a focused checkbox after sorting a scrollable list.

## Field validation

Use the default `error-live="assertive"` when an error needs immediate attention without moving focus, such as a server rejection. The field announces the message through an alert and includes it in the description.

For a form that focuses the first invalid field, set `error-live="polite"` before validation. Kencana keeps an empty live region available for its first update. The control keeps its hint in `aria-describedby` and links a visible error through `aria-errormessage`. Clearing the error removes the invalid state and error relation. Native constraints such as `required` still apply.

```html
<kc-text-field name="name" label="Name" required error-live="polite"></kc-text-field>
```

The workshop handles the native `invalid` event. When focus moves, it lets the screen reader announce the field before adding the message. A quick correction prevents a stale error.

```js
const field = document.querySelector('kc-text-field[name="name"]')
field.addEventListener('invalid', (event) => {
  event.preventDefault()
  const show = () => field.setAttribute('error', 'Enter your name.')
  if (field.matches(':focus-within')) return show()
  field.focus()
  setTimeout(() => {
    if (field.isConnected && !field.value) show()
  }, 120)
})
field.addEventListener('kc-change', () => field.removeAttribute('error'))
```

The 120 ms interval is a choice in the examples. The component applies `error` synchronously. For other constraints, check that the submitted value is still invalid before showing a pending message. Keep the feedback immediate if the field already has focus.

## Screen reader findings

We inspected Orca 46.1 speech logs on Ubuntu 24.04 using keyboard input on a virtual display. The packed 1.0.0 workshop used the Nila theme in Purnama mode. We checked the required field, badge hint, switch state, dialog title, return to Review after Escape and selection of the When and Where tabs.

| Browser                | Activate Review with an empty name              | Press Enter inside the empty field |
| ---------------------- | ----------------------------------------------- | ---------------------------------- |
| Chrome for Testing 153 | One “Enter your name.” after the field and hint | One “Enter your name.”             |
| Firefox 155            | One “Enter your name.” after the field and hint | One “Enter your name.”             |

With the earlier example, setting the error and moving focus together produced two messages in Chrome. Firefox could miss an update to a previously hidden polite region while focus stayed in the field. Timing and speech can vary across systems. Audible verification with VoiceOver and NVDA remains open.

## Hands-on checks

Start the same form on a temporary loopback URL. Add a candidate archive after `--serve` to review a specific build. Press Control-C when finished.

```sh
npm run test:accessibility -- --serve
```

The printed URL serves the original workshop. Append `?catalogue&mode=purnama` to include every control, including the pickers and overlays.

Open the printed URL in Safari with VoiceOver and in Firefox or Chrome with NVDA. Repeat with `?theme=nila&mode=purnama`. In Safari, use Option-Tab if Tab skips buttons. Use the screen reader's interaction mode when testing control keys.

1. Move to **Name**. Listen for the label, required state and badge hint. Toggle **Workshop reminders** and confirm its state is announced.
2. Activate **Review** with an empty name. Confirm focus returns immediately and “Enter your name” is spoken once. Type a letter, delete it and press Enter inside the empty field. Listen for the same message once. Enter a name and check that the stale error disappears.
3. Activate **Review** again. Check the dialog title, submitted name, close control and footer action. Confirm the background form is unavailable. Dismiss with Escape and verify focus returns to **Review**. Repeat using **Edit registration**.
4. Navigate **Workshop details**. Check selection and panel announcements when moving from **When** to **Where** and back. Confirm the disabled tab is skipped.
5. Repeat with the browser's own zoom at 200% and 400% and with reduced motion enabled in the operating system. Check visible focus, text wrapping, clipping and whether each action remains reachable.

Record the archive version, operating system, browser and screen reader versions, expected and heard announcements and any issues. The Playwright suite does not run Orca, VoiceOver or NVDA. Speech logs and CSS zoom checks still need follow-up with audible speech and the browser’s own zoom.
