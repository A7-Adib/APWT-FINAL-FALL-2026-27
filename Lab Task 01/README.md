# Student Dashboard — Labs 01, 02 & 03

A full-featured React Student Dashboard built progressively across three labs, combining reusable components, `PropTypes` validation, hooks (`useState`, `useEffect`), global state with Context API, validated form submission, `localStorage` persistence, and a Luxury Emerald & Champagne light/dark theme (`#03403A`, `#04BF9D`, `#50592E`, `#F2CA99`, `#262626`).

## Features

- **ThemeContext (Light / Dark Mode)** — `ThemeProvider` manages global light/dark theme state and syncs it with `:root[data-theme]` and `localStorage`; toggled from `DashboardHeader`.
- **StudentContext & Persistence** — `StudentProvider` manages students, search query, sort order, favorites, `addStudent`, and `removeStudent`, persisting changes to `localStorage` and rehydrating on load after the simulated 1.5s fetch.
- **Validated Registration Form (`AddStudentForm`)** — Validates Full Name (required), Student ID (unique, `XX-XXXXX-X` format), Major (required), and GPA (`0.0–4.0`), displaying inline field errors, resetting on valid submit, and auto-dismissing a success toast after 3 seconds.
- **Live Search & Sort Controls** — `SearchBar` and `SortControls` consume `StudentContext` directly via `useContext` without prop drilling.
- **Student Cards & Actions** — `StudentCard` displays student info, `StatBadge` metrics, `CourseTag` pills, a Favorite toggle reflected in `DashboardHeader`, and a Remove Student button.
- **Dynamic Tab Title** — Updates `document.title` via `useEffect` to match the displayed student count.

## Project Structure

- `src/context/ThemeContext.jsx` — Light/dark `ThemeContext` and `ThemeProvider`.
- `src/context/StudentContext.jsx` — Global `StudentContext`, `StudentProvider`, and `localStorage` sync.
- `src/components/DashboardHeader.jsx` — Branding, navigation, favorite counter, and theme toggle.
- `src/components/AddStudentForm.jsx` — Registration form with inline validation and 3s success toast.
- `src/components/SearchBar.jsx` — Context-backed live search input.
- `src/components/SortControls.jsx` — Context-backed sort controls (`Default`, `Name (A–Z)`, `GPA (High–Low)`).
- `src/components/StudentCard.jsx` — Student profile card with Favorite and Remove actions.
- `src/components/StatBadge.jsx` — Reusable metric badge.
- `src/components/CourseTag.jsx` — Reusable course pill badge.
- `src/styles/dashboard.css` — Custom CSS tokens for light and dark Luxury themes.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
