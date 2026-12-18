# CartShare

CartShare is a lightweight browser-based group shopping cart. Create a shopping room, add items, review room activity, track progress toward free delivery, and print a receipt.

## Features

- Enter a name to get started.
- Create a shopping room or join a room by code.
- Add products with prices and quantities; update quantities or remove items.
- See the cart total and progress toward the ₹500 free-delivery threshold.
- Review room activity and generate a printable receipt (or save it as a PDF).
- Responsive layouts for desktop and mobile screens.

## Run locally

There is no build step or backend. Serve the repository root with a local static web server, then open the app's entry page.

For example, with Python installed, run this from the repository root:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000/html/index.html> in your browser. You can also use a VS Code extension such as Live Server, serving from the repository root and opening `html/index.html`.

Bootstrap and Bootstrap Icons are loaded from jsDelivr, so an internet connection is needed for those CDN assets.

## App pages

- `html/index.html` — enter your name.
- `html/dashboard.html` — create a room or join one with its code.
- `html/room.html` — manage room members and the shared cart; view totals, activity, and receipt options.
- `html/activity.html` — view the active room's activity history.

## Project structure

```text
css/        Shared stylesheets
html/       App pages
js/         Page behavior, cart, room, activity, receipt, and storage helpers
```

## Data and limitations

This is a front-end demo with no server-side database or account authentication. Names, rooms, cart items, and activity are stored in the browser's `localStorage`. That means data is limited to the current browser profile and origin; a room code does not synchronize a room between separate browsers or devices. Clearing browser storage removes the saved data. Login is name-only and does not provide access control.

Allow pop-ups to generate a receipt. Use the browser print dialog to print it or save it as a PDF.
