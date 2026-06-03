# Architecture Overview — Admin Absensi Karyawan

This document explains the main parts of the app and how they interact.

Entry point

- `src/main.tsx` mounts the React app and loads global CSS (`backstrap.css`) and vendor assets.

Routing

- `src/routes/index.tsx` defines app routes and maps them to page components under `src/pages/`.

Layouts

- `src/layouts/DashboardLayout.tsx` provides the sidebar, topbar, footer and the content area. It controls sidebar open/collapse state and the main page chrome.

Pages

- `src/pages/AttendanceList.tsx` — lists attendance records and exposes delete/edit actions.
- `src/pages/AttendanceCreate.tsx` — shows the `AttendanceForm` for creating a new record.
- `src/pages/AttendanceEdit.tsx` — loads a record by id and reuses `AttendanceForm` for updates.

Components

- `src/components/AttendanceForm.tsx` — form built with `react-hook-form` and `zod` validation. Handles submit + cancel flows.
- `src/components/AttendanceTable.tsx` — table rendering, badges for time fields, and action buttons.
- `src/components/Pagination.tsx` — simple page navigation controls.

Local storage & data

- `src/lib/storage.ts` abstracts `localStorage` access: create, read, update, delete, list, and simple pagination.
- Data model defined in `src/types/attendance.ts`.

Validation

- `src/lib/validation.ts` defines a Zod schema for the `AttendanceForm` and exported TypeScript types.

Styling

- `src/styles/backstrap.css` contains the primary styling, variables, and layout rules. Important sections:
  - CSS variables at the top control theme colors and surface values.
  - Sidebar / Topbar / Content layout rules.
  - Component-level tweaks (cards, tables, badges, forms).

Extending the app

- To add backend sync: extend `src/lib/storage.ts` to call an API and fall back to `localStorage` during offline/local development.
- To add authentication: wrap routes and add user/session management; adjust `DashboardLayout` to show user controls.

Where to look when things break

- Visual issues: `src/styles/backstrap.css` and `src/layouts/DashboardLayout.tsx`.
- Form validation: `src/lib/validation.ts` and `src/components/AttendanceForm.tsx`.
- Data issues: `src/lib/storage.ts` and `src/pages/*`.
