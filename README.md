# CNAPP Dynamic Widget Dashboard ([![Dashboard Live Demo](https://shields.io)](https://accuknox-dashboardclone.netlify.app/))

A responsive frontend dashboard built with React, Material UI (MUI), Redux Toolkit, and `redux-persist`. Users can dynamically browse categorized widgets, search across all categories, remove widgets from cards or via the management drawer, create custom widgets, and persist changes locally in `localStorage`.

## Features Implemented

- **Dynamic Category & Widget Rendering:** Categories (`CSPM Executive Dashboard`, `CWPP Dashboard`, `Registry Scan`, `Ticket Dashboard`) and their widgets are driven by `src/data/initialDashboard.js` and managed in Redux.
- **Visual Summary Widgets & Custom Text Widgets:** Initial widgets display lightweight CSS/MUI donut charts, segmented severity bars, or empty-graph states, while user-created widgets render custom text cleanly.
- **Add Widget Drawer:** Right-side MUI `Drawer` with category tabs (`CSPM`, `CWPP`, `Image`, `Ticket`), category widget filter, checkboxes synced with dashboard state, and `Cancel` / `Confirm` actions (pending checkbox changes apply only on Confirm).
- **Custom Widget Creation:** Form inside the Add Widget drawer to create a new widget with validation (non-empty name and text), immediate dashboard update, and duplicate ID prevention.
- **Remove Widget:** Remove widgets either by clicking the close (`×`) icon on any widget card or by unchecking them in the Add Widget drawer and confirming.
- **Cross-Category Search:** Case-insensitive search bar in the top header that filters widgets across all categories, hides empty categories while searching, and restores the full view when cleared.
- **Local Persistence:** Uses `redux-persist` (`localStorage`) so added, removed, and custom widgets survive browser refreshes.
- **Responsive Layout:** Adapts across desktop (3-column grid), tablet (2-column grid), and mobile (1-column stack).

## Technology Stack

- **React 18** + **Vite 6**
- **Material UI (MUI v6)** (`@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`)
- **Redux Toolkit** & **React Redux**
- **redux-persist** (`localStorage` persistence)
- **Vitest** & **React Testing Library** (automated tests)

## Project Structure

```text
src/
├── components/
│   ├── AddWidgetDrawer.jsx
│   ├── CategorySection.jsx
│   ├── DashboardHeader.jsx
│   └── WidgetCard.jsx
├── data/
│   └── initialDashboard.js
├── pages/
│   └── Dashboard.jsx
├── store/
│   ├── slices/
│   │   └── dashboardSlice.js
│   └── store.js
├── test/
│   ├── dashboard.test.jsx
│   └── setup.js
├── App.jsx
├── main.jsx
└── theme.js
```

## Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher recommended)

## How to Setup & Run Locally

1. **Clone the repository** and open the project directory:

   ```bash
   git clone <your-repository-url>
   cd AccuKnox_assessment
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open the URL shown in the terminal (default: `http://localhost:5173`).

4. **Run automated tests:**

   ```bash
   npm test
   ```

5. **Create and preview a production build:**

   ```bash
   npm run build
   npm run preview
   ```

## Resetting Saved Dashboard State

Dashboard changes are persisted under the `persist:cnapp-dashboard-v2` key in browser `localStorage`. To reset the dashboard back to the initial JSON data, open browser DevTools → **Application** → **Local Storage**, delete `persist:cnapp-dashboard-v2`, and refresh the page.

## Additional Documentation

- **[Code Walkthrough (`CODE_EXPLANATION.md`)](./CODE_EXPLANATION.md):** Detailed explanation of every file, component, Redux action, and data flow in the project.
- **[AI Usage Report (`AI_USAGE.md`)](./AI_USAGE.md):** Transparent summary of where and why AI tools were used (partial initial planning, Stitch design context alignment, and test creation).

## Live Deployment

- **Netlify URL:** [![Live Demo](https://shields.io)](https://accuknox-dashboardclone.netlify.app/)

