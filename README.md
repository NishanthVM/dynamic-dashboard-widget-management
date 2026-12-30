# Dynamic Dashboard & Widget Management

## Project Overview

A CNAPP-style security dashboard whose categories and widgets are driven entirely by JSON. Users can create, edit, remove and search widgets, and show the same widget in several categories. It runs fully in the browser: there is no backend, and changes are saved in `localStorage`.

The interface follows the reference screenshots in [`dash/`](dash).

## Technologies Used

| Technology | Purpose |
| --- | --- |
| React 19 + TypeScript | UI components and type safety |
| Vite | Dev server and production build |
| Tailwind CSS 4 | Styling; design tokens are in `src/index.css` |
| Zustand | Central state, with the `persist` middleware for `localStorage` |
| React Router | Dashboard, category, assignment and settings pages |
| Lucide React | Icons |
| Fontsource Poppins | Self-hosted font, so the app works offline |
| Vitest, Oxlint | Store tests and linting |

## Features

- **Dynamic dashboard**: every category and widget is rendered from the store with `.map()`.
- **Add a widget**: name, text and category are required, and duplicate names are rejected.
- **Choose existing widgets**: a checklist per category in the Add Widget drawer. Nothing changes until you press Confirm.
- **Remove a widget**: the X on a card removes it from that category only.
- **Manage Categories**: a widget-by-category table. Ticking a box saves immediately. A widget with no category stays in the list so it can be assigned again.
- **Edit or permanently delete a widget**: permanent deletion asks for confirmation.
- **Add or delete a category**: deleting a category keeps its widgets.
- **Global search**: partial, case-insensitive matching on name and text across all widgets, including unassigned ones. Each result links to the widget in its category.
- **Persistence**: changes survive a refresh and sync between open tabs. Settings has a reset to the sample data.
- **Responsive and accessible**: three, two or one column, a navigation drawer on small screens, keyboard support and labelled controls.

## Project Structure

```text
dash/                     Reference screenshots
src/
├── components/
│   ├── layout/           Sidebar, header, page shell, dialog host
│   ├── dashboard/        Category section, widget card, charts
│   ├── widgets/          Add drawer, edit modal, shared form, search
│   ├── categories/       Assignment table, add category modal
│   └── ui/               Button, Dialog, Popover, Field, Tabs, Toast
├── data/dashboard.json   Default categories, widgets and associations
├── hooks/useDismiss.ts   Close on Escape or outside press
├── pages/                Dashboard, Manage Categories, Settings
├── store/
│   ├── dashboardStore.ts Persisted dashboard data and actions
│   └── uiStore.ts        Open dialog and toast (not persisted)
├── types/dashboard.ts    Shared interfaces
└── utils/widgets.ts      Search, validation, id generation
```

## Installation Instructions

Requires a current Node.js LTS release.

```bash
npm install
npm run dev
```

Open the address printed in the terminal, normally <http://localhost:5173>.

Other checks:

```bash
npm test
npm run lint
```

## Production Build

```bash
npm run build
npm run preview
```

The preview normally runs at <http://localhost:4173>. When deploying `dist/` to a static host, send unknown paths to `index.html` so that links such as `/assignments` work after a refresh.

## State Management

`src/store/dashboardStore.ts` holds three pieces of data:

- `categories`: the ordered list of sections
- `widgets`: every widget, stored once
- `categoryWidgetIds`: for each category id, the ordered ids of the widgets it shows

Because categories only hold ids, editing a widget updates it everywhere, and removing it from one category cannot affect another.

| Action | Effect |
| --- | --- |
| `addWidget`, `updateWidget`, `deleteWidget` | Change the global widget list. Deleting also clears associations |
| `assignWidget`, `unassignWidget` | Change one association. Assigning twice has no effect |
| `setAssignments` | Replaces all associations when the drawer is confirmed |
| `addCategory`, `deleteCategory` | Change the category list. Widgets are kept |
| `resetDashboard` | Restores the sample data |

Components subscribe to the slices they need, and all updates are immutable.

## JSON Structure

The defaults are in `src/data/dashboard.json`:

```json
{
  "categories": [
    {
      "id": "registry-scan",
      "name": "Registry Scan",
      "shortName": "Image",
      "description": "Container registry security overview"
    }
  ],
  "widgets": [
    {
      "id": "widget-012",
      "name": "Registry Overview",
      "text": "4 registries are connected.",
      "type": "text"
    }
  ],
  "categoryWidgetIds": {
    "registry-scan": ["widget-012"]
  }
}
```

- **Add a category**: add an entry to `categories` and a matching key in `categoryWidgetIds`.
- **Add a widget**: add an entry to `widgets`, then put its id in one or more `categoryWidgetIds` lists.
- **Show a chart**: set `type` to `donut` or `bar` and add `segments`, each with a `label`, `value` and `color`. An empty list shows "No Graph data available!". `total` and `totalLabel` are optional.

The JSON is only read on first launch. After editing it, use **Settings → Reset dashboard** to load the new defaults.

## Data Persistence

Zustand's `persist` middleware writes the dashboard to `localStorage` under the key `cnapp-dashboard` after every change and restores it on load. Data belongs to one browser on one device; clearing site data removes it.

## Known Limitations

- Widget figures are sample data. The time range is remembered, but it does not filter anything.
- Refresh reloads the saved state from `localStorage`; there is no server to query.
- Widgets created in the interface are text widgets. Charts are defined in the JSON.
