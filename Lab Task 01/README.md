# Student Dashboard — Lab 01 & Lab 02

An interactive Student Dashboard built with React functional components, hooks (`useState`, `useEffect`), `PropTypes` validation, and custom CSS design tokens styled with a Luxury Emerald & Champagne palette (`#03403A`, `#04BF9D`, `#50592E`, `#F2CA99`, `#262626`).

## Features

- **Simulated API Fetch** — Loads student records asynchronously via `useEffect` and `setTimeout` (1.5 seconds) with cleanup and a loading spinner.
- **Live Search** — Filters students in real time by name or major via the `SearchBar` component.
- **Sort Controls** — Sorts displayed students by Default order, Name (A–Z), or GPA (High–Low) via `SortControls`.
- **Favorites & Lifted State** — Each `StudentCard` manages its favorite toggle state and reports updates to `App` to show the total favorite count in `DashboardHeader`.
- **Dynamic Tab Title** — Updates `document.title` via `useEffect` to reflect the currently displayed student count.

## Components

- `DashboardHeader` (`src/components/DashboardHeader.jsx`) — Displays dashboard branding, navigation bar, and total favorites counter.
- `SearchBar` (`src/components/SearchBar.jsx`) — Controlled live search input with clear action.
- `SortControls` (`src/components/SortControls.jsx`) — Accessible sort button group.
- `StatBadge` (`src/components/StatBadge.jsx`) — Displays a label-value metric pair in both the Cohort Overview and inside each `StudentCard`.
- `CourseTag` (`src/components/CourseTag.jsx`) — Renders color-coded enrolled course pills.
- `StudentCard` (`src/components/StudentCard.jsx`) — Displays student avatar, details, favorite toggle, GPA/credits, and enrolled courses.
- `App` (`src/App.jsx`) — Manages state, simulated fetching, derived filtering/sorting, and page composition.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
