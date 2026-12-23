# Ruang Cetak

This standalone React 19 application tracks print orders for a fictional studio in George Town. It uses the Web Components, React types and stylesheet from one local Kencana tarball. It has its own strict TypeScript project and Vite build. No part of the app imports Kencana’s source tree.

## Run it locally

Use Node 24. From the repository root, build Kencana, then make a fresh copy of the app outside the checkout.

```sh
archive=$(npm pack --silent)
studio=$(mktemp -d)
cp examples/print-studio/*.tsx examples/print-studio/*.ts examples/print-studio/*.css "$studio/"
cp examples/print-studio/index.html examples/print-studio/package.json examples/print-studio/tsconfig.json "$studio/"
cp "$archive" "$studio/kencana.tgz"
cd "$studio"
npm install --ignore-scripts
npm run build
npm run preview
```

Open the address Vite prints. The app uses a separate browser store for each origin. The production build under `dist/` can be served from a subdirectory.

## Try the workflow

1. Search by customer, order name or ID. Choose a product to narrow the board.
2. Create an order. Clear **Pieces**, then try zero. The `kc-number-field` submits a string so the editor can distinguish these cases. Use the step buttons or type a whole number from 1 to 9,999, then save.
3. Open the order, edit a field, press Escape and immediately reopen it. The saved details should be intact.
4. Change the status to **Collected**. Find the order in **All orders**, sort by quantity and reload. Reopen the order and change its status to **Ready** to put it back on the board.

The sample starts with eight fictional records. Changes are stored locally under `ruang-cetak.orders.v1`. When storage is unavailable or existing data cannot be read, the app displays a warning and keeps edits in memory for the current page. It has no server, user accounts or multi-user synchronization. Use sample data.

## Reproduce the audit

From the Kencana checkout, run `npm run test:studio -- ./kencana.tgz` with a build that includes `kc-number-field` and the Playwright browsers installed. The runner copies only the sources and archive to a new temporary directory, checks TypeScript, builds the app and serves it on loopback. It exercises the workflow in Chromium, Firefox and WebKit at 1280 and 320 CSS pixels, checks axe results on the board, invalid form and sorted table, and tests storage denial. The runner removes its own temporary project when it exits.
