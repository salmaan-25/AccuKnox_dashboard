# Complete Code Walkthrough — CNAPP Dynamic Widget Dashboard

This guide explains every file in the project, what each function/component does, and how data flows from `localStorage` and Redux to the Material UI (MUI) components.

---

## 1. Big Picture: How Everything Connects

```text
localStorage ("persist:cnapp-dashboard-v2")
   ↕  (redux-persist automatically saves & restores Redux state)
Redux Store (src/store/store.js)
   └── dashboardSlice (src/store/slices/dashboardSlice.js)
          └── Initialized from src/data/initialDashboard.js
   ↓  (useSelector / useDispatch)
Dashboard.jsx (src/pages/Dashboard.jsx)
   ├── DashboardHeader.jsx    → Title, Search input, Add Widget button, Time Range menu
   ├── CategorySection.jsx    → Loops through visible categories & renders a 3-column grid
   │      └── WidgetCard.jsx  → Renders chart (initial widgets) or text (custom widgets) + Remove (×) button
   └── AddWidgetDrawer.jsx    → Right-side MUI Drawer with tabs, checkboxes, Cancel/Confirm, and New Widget form
```

**Core idea:**
- **Redux** is the single source of truth for categories and widgets.
- **Search** is *not* stored in Redux—it is simple React `useState` in `Dashboard.jsx` that filters the Redux list before rendering.
- **Pending drawer checkboxes** stay in local React `useState` inside `AddWidgetDrawer.jsx` until you click **Confirm** (so **Cancel** discards them cleanly).

---

## 2. Root Files

### `package.json`
Defines project metadata, scripts, and dependencies:
- **Scripts:**
  - `npm run dev` — starts the Vite local development server (`vite`).
  - `npm run build` — bundles the production app into `dist/` (`vite build`).
  - `npm run preview` — serves the built `dist/` folder locally (`vite preview`).
  - `npm test` — runs all automated tests once (`vitest run`).
- **Runtime Dependencies:**
  - `react`, `react-dom` — React 18 UI library.
  - `@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled` — Material UI components, icons, and styling engine.
  - `@reduxjs/toolkit`, `react-redux` — central Redux store, slice, `useSelector`, and `useDispatch`.
  - `redux-persist` — saves Redux state into browser `localStorage` and restores it on reload.
- **Dev Dependencies:**
  - `vite`, `@vitejs/plugin-react` — build tool and React fast refresh plugin.
  - `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event` — unit & component test runner.

### `vite.config.js`
Configures Vite with `@vitejs/plugin-react` and configures Vitest (`test.environment: 'jsdom'`, `globals: true`, `setupFiles: './src/test/setup.js'`) so React components can be tested in a simulated DOM.

### `index.html`
The single HTML page served by Vite. It:
1. Loads the `Roboto` font from Google Fonts (MUI's standard typeface).
2. Provides `<div id="root"></div>` where React mounts.
3. Loads `/src/main.jsx` as an ES module.

### `.gitignore`
Prevents `node_modules`, `dist`, `dist-ssr`, `*.local`, and `.DS_Store` from being committed to Git.

### `README.md`
Contains user-facing documentation: features, stack, prerequisites, local setup (`npm install`, `npm run dev`), `npm test`, `npm run build`, and a placeholder for the Netlify URL.

---

## 3. Application Entry & Theme

### `src/main.jsx`
The JavaScript entry point rendered into `#root`:
- Wraps `<App />` in `<Provider store={store}>` so every component can access Redux (`useSelector` / `useDispatch`).
- Wraps `<App />` in `<PersistGate loading={null} persistor={persistor}>` so React waits until `redux-persist` finishes reading saved state from `localStorage` before rendering.

### `src/App.jsx`
Sets up Material UI across the app:
- `<ThemeProvider theme={theme}>` applies our custom colors, typography, and card/button styles from `src/theme.js`.
- `<CssBaseline />` normalizes browser CSS defaults and sets the `#F0F5FA` light-slate background color.
- Renders `<Dashboard />`.

### `src/theme.js`
Uses MUI's `createTheme()` to define the visual design system tokens:
- **Palette:** Primary deep indigo (`#141464`), secondary blue (`#4F75FF`), error red (`#B91C1C`), page background (`#F0F5FA`), card surface (`#FFFFFF`), text primary (`#0F172A`), text secondary (`#64748B`), divider (`#E2E8F0`).
- **Typography:** `Roboto` font family with explicit sizes/weights (`h5`, `h6`, `subtitle1`, `body1`, `body2`, `button` with `textTransform: 'none'`).
- **Component overrides:**
  - `MuiButton`: `disableElevation: true`, `8px` rounded corners, smooth `150ms` transitions.
  - `MuiCard`: `16px` rounded corners and subtle ambient shadow (`0 2px 10px rgba(15, 23, 42, 0.05)`).

---

## 4. Data & Redux State

### `src/data/initialDashboard.js`
Holds the initial JSON-like JavaScript array of 4 categories (`cspm`, `cwpp`, `image`, `ticket`):
- Each category object has:
  - `id` — stable identifier (`'cspm'`, `'cwpp'`, `'image'`, `'ticket'`).
  - `name` — section heading on the dashboard (e.g., `'CSPM Executive Dashboard'`).
  - `tabLabel` — short label used on the drawer tabs (`'CSPM'`, `'CWPP'`, `'Image'`, `'Ticket'`).
  - `showWhenEmpty` — `true` for `cspm`, `cwpp`, and `image` (so their `+ Add Widget` slot stays visible even if all widgets are removed), and `false` for `ticket` (hidden until at least one Ticket widget exists).
  - `widgets` — array of widgets currently displayed on the dashboard.
  - `availableWidgets` — array of all widgets known to that category (used to show checkboxes in the Add Widget drawer, even after a widget is removed from `widgets`).
- Each widget object has:
  - `id` — unique stable ID.
  - `name` — title shown on the card and in the drawer checkbox list.
  - `text` — descriptive text (also used by search!).
  - `chart` *(optional, present only on the 6 initial widgets)* — describes a lightweight visual (`type: 'donut'`, `'empty-graph'`, or `'bar'`). Custom widgets created by the user do not have `chart`, so they render plain text.

### `src/store/slices/dashboardSlice.js`
Defines the Redux Toolkit slice (`name: 'dashboard'`):
- `initialState`: `{ categories: initialDashboard }`.
- **Reducer `addWidget(state, action)`:**
  1. Reads `{ categoryId, widget }` from `action.payload`.
  2. Trims `widget.name` and `widget.text`; returns early if either is empty.
  3. Finds the target category by `categoryId`.
  4. Normalizes the widget (`id`, `name`, `text`, plus `chart` if present so re-checking an initial widget preserves its chart).
  5. Pushes to `category.widgets` only if `widget.id` is not already present (prevents duplicates).
  6. Pushes to `category.availableWidgets` if not already present (so newly created custom widgets also appear in the drawer checkbox list).
- **Reducer `removeWidget(state, action)`:**
  1. Reads `{ categoryId, widgetId }` from `action.payload`.
  2. Filters `widgetId` out of `category.widgets`.
  3. Leaves `category.availableWidgets` untouched so the user can still see the unchecked widget in the Add Widget drawer and re-add it later.

### `src/store/store.js`
Configures Redux Toolkit + `redux-persist`:
- Combines reducers (`dashboard: dashboardReducer`).
- Wraps `rootReducer` with `persistReducer` using `key: 'cnapp-dashboard-v2'`, `storage` (`localStorage`), and `whitelist: ['dashboard']`.
- Exports `createAppStore(preloadedState)` (reused by both the app and automated tests) with `serializableCheck.ignoredActions` ignoring `redux-persist` internal actions (`FLUSH`, `REHYDRATE`, `PAUSE`, `PERSIST`, `PURGE`, `REGISTER`) to avoid false Redux Toolkit warnings.
- Exports `store` and `persistor`.

---

## 5. UI Components

### `src/pages/Dashboard.jsx`
The main page container connecting Redux state to UI components:
- **Redux hooks:** Reads `categories` with `useSelector` and gets `dispatch` with `useDispatch`.
- **Local UI state:**
  - `searchQuery` — controlled search string from the header.
  - `drawerOpen` — boolean controlling whether `AddWidgetDrawer` is open.
  - `drawerCategoryId` — which category tab opens by default (for example, clicking `+ Add Widget` inside CWPP opens the drawer on the `CWPP` tab).
- **Handlers:**
  - `handleRemoveWidget(categoryId, widgetId)` — dispatches `removeWidget`.
  - `handleCreateCustomWidget(categoryId, widget)` — dispatches `addWidget` immediately when the custom widget form is submitted.
  - `handleConfirmSelections(selectedByCategory)` — compares the drawer's checked IDs against Redux `category.widgets` and dispatches `addWidget` for newly checked items and `removeWidget` for unchecked items.
- **Derived search filtering (`visibleSections`):**
  - When `searchQuery.trim()` is non-empty, filters each category's widgets case-insensitively on `widget.name` and `widget.text`, and hides categories with 0 matches.
  - If no widgets match anywhere, displays a clean `"No matching widgets found"` empty-state card.

### `src/components/DashboardHeader.jsx`
Renders two areas:
1. **Sticky MUI `AppBar`:**
   - Breadcrumbs (`Home > Dashboard V2`).
   - Controlled search `TextField` (`"Search anything..."`) with a search icon and a clear (`×`) button when non-empty.
   - Right-side header chrome (`Prod-Cloud-01` label, notification bell badge, `AR` avatar + `Alex Rivera`).
2. **Page Title & Action Toolbar:**
   - `CNAPP Dashboard` heading.
   - `Add Widget +` button (`onOpenDrawer`).
   - Refresh button (`SyncIcon` with a `350ms` spin animation).
   - More options icon button.
   - Time range button (`Last 2 days`, `Last 7 days`, `Last 30 days`) backed by a local `timeRange` state and MUI `Menu`.

### `src/components/CategorySection.jsx`
Renders a single category block:
- Displays the category heading (`category.name`).
- Uses a responsive CSS Grid inside MUI `<Box>`:
  - `1` column on mobile (`xs`), `2` columns on tablet (`md`), `3` columns on desktop (`lg`).
- Maps `widgets` into `<WidgetCard />` components.
- When `showAddSlot` is `true` (i.e., not currently searching), appends an outlined `+ Add Widget` placeholder card that opens the drawer on that category's tab.

### `src/components/WidgetCard.jsx`
Renders one widget card with a title, a remove (`×`) `IconButton`, and a `WidgetBody`:
- **`DonutChartBody`:** Computes cumulative percentage stops from `chart.segments` and renders a CSS `conic-gradient(...)` circle with an inner white circle showing `chart.total` and `chart.totalLabel`, plus a vertical legend list.
- **`SegmentedBarBody`:** Renders the headline metric (`1470 Total Vulnerabilities` / `2 Total Images`), a rounded horizontal bar composed of colored percentage segments, and a 2-column legend grid.
- **`empty-graph`:** Renders a centered `InsertChartOutlinedIcon` and `"No Graph data available!"`.
- **Fallback (Custom Widgets):** Renders `widget.text` inside a soft `#F8FAFC` content box.

### `src/components/AddWidgetDrawer.jsx`
Renders the right-side MUI `<Drawer>` (`520px` wide on desktop, full width on mobile):
- **Header:** Indigo `#141464` bar with `"Add Widget"` title and close (`×`) icon.
- **Local Draft State:**
  - `activeCategoryId` — currently selected tab.
  - `selectedByCategory` — object mapping each `categoryId` to an array of checked `widget.id`s.
  - `drawerSearch` — optional filter input for the active category's checklist.
  - `widgetName`, `widgetText`, `formErrors` — controlled inputs and validation messages for the **Create New Widget** form.
- **`useEffect` initialization:** Resets draft selections and form fields **only when `open` becomes `true`** (it intentionally does not depend on `categories`, so creating a custom widget in Redux while the drawer is open does not reset your active tab or pending checkboxes).
- **Custom Widget Form (`handleCreateSubmit`):**
  - Rejects blank/whitespace values with inline `helperText`.
  - Generates a unique ID (`custom-${Date.now()}-${Math.random()...}`).
  - Calls `onCreateCustomWidget` (immediately adding it to Redux) and marks the new ID as checked in `selectedByCategory`, then clears the form.
- **Footer (`Cancel` / `Confirm`):**
  - **Cancel** closes the drawer without touching Redux checkbox changes.
  - **Confirm** calls `onConfirmSelections(selectedByCategory)` and closes the drawer.

---

## 6. Automated Tests

### `src/test/setup.js`
Imports `@testing-library/jest-dom` matchers (such as `toBeInTheDocument`, `toBeChecked`, `toHaveValue`).

### `src/test/dashboard.test.jsx`
Contains 9 Vitest + React Testing Library tests covering:
1. `dashboardSlice`: adding widgets & preventing duplicate IDs.
2. `dashboardSlice`: ignoring empty/whitespace widget names or text.
3. `dashboardSlice`: removing from `widgets` while keeping in `availableWidgets`.
4. Dynamic rendering of categories, initial widgets, and initial charts.
5. Removing a widget via the card `×` button.
6. Drawer checkbox behavior: uncheck + **Cancel** discards changes; uncheck + **Confirm** removes; re-check + **Confirm** restores widget and chart.
7. Custom widget validation errors, immediate creation in `Ticket`, and plain-text rendering.
8. Cross-category case-insensitive search and restoring all sections when cleared.
9. `redux-persist` persistence round-trip (`localStorage` save + rehydration into a new store).
