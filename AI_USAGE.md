# AI Usage Report

This document transparently summarizes where and why AI tools were used while completing the **CNAPP Dynamic Widget Dashboard** frontend assessment.

## Summary of AI Usage

AI assistance was used selectively in three specific areas—**partial initial planning**, **Stitch design extraction and MUI token alignment**, and **test file creation & verification**—while keeping the application architecture, state flow, and scope aligned with the assessment requirements.

---

### 1. Partial Initial Planning
- **How AI was used:** Used AI to draft a small portion of the initial planning breakdown—specifically organizing the implementation order, confirming state ownership boundaries (Redux vs. local React state for drawer drafts and search), and defining a minimal folder layout.
- **Genuine reason:** Breaking down requirements early helped avoid over-engineering (such as adding unnecessary routing, backend mocks, or third-party charting libraries) and kept the focus strictly on the core assessment deliverables.

---

### 2. UI Design with Stitch & Design Context Alignment
- **How AI was used:** Used **Google Stitch** (`MUI Dashboard Design`) to establish the visual layout, palette, typography, card proportions, and drawer interaction pattern, and used AI via the Stitch MCP integration to read the exact design tokens (colors, spacing, radii, typography scale, and component structure) and map them accurately into MUI's theme (`src/theme.js`) and layout components.
- **Genuine reason:** Manually translating spacing, color tokens, and layout hierarchy from static PDF screenshots can introduce visual inconsistencies. Pulling the exact design context from Stitch ensured consistent Material UI styling and fidelity to the reference dashboard.

---

### 3. Test File Creation & Automated Testing
- **How AI was used:** Used AI to create the Vitest + React Testing Library setup (`src/test/setup.js` and `src/test/dashboard.test.jsx`) and verify test cases for the Redux slice, drawer checkbox `Cancel`/`Confirm` behavior, custom widget form validation, cross-category search filtering, and `redux-persist` `localStorage` rehydration.
- **Genuine reason:** Writing comprehensive DOM interaction and persistence tests in `jsdom` requires careful setup around MUI modal/drawer accessibility roles and asynchronous `redux-persist` hydration. Using AI for test authoring accelerated coverage and caught edge cases (such as preventing drawer state resets when Redux categories update) before final build verification.

---

## Scope Discipline
- AI was **not** used to add unrequested features such as authentication, etc.
- All code and test results were verified locally using `npm test` (9/9 passing) and `npm run build`.
