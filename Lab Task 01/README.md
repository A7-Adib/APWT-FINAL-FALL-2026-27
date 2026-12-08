# Student Dashboard — Lab Task 01 (Foundation UI)

A static Student Dashboard UI shell built with reusable React functional components, `PropTypes` validation, and custom CSS design tokens.

## Components

- `DashboardHeader` (`src/components/DashboardHeader.jsx`) — Displays the dashboard title, tagline, and primary navigation bar.
- `StatBadge` (`src/components/StatBadge.jsx`) — Displays a label-value metric pair; reused in both the Cohort Overview strip and inside each `StudentCard`.
- `CourseTag` (`src/components/CourseTag.jsx`) — Renders a color-coded pill badge for an enrolled course.
- `StudentCard` (`src/components/StudentCard.jsx`) — Displays student avatar, name, ID, major, GPA/credits via `StatBadge`, and enrolled courses via `CourseTag`.
- `App` (`src/App.jsx`) — Composes the dashboard layout and passes student and navigation data down via props.

## Styling

Custom styles and CSS custom properties (colors, font sizes, spacing, radii, and shadows) are defined in `src/styles/dashboard.css`.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
