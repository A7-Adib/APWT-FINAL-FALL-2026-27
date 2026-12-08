import DashboardHeader from './components/DashboardHeader.jsx';

const NAV_LINKS = [
  { label: 'Overview', href: '#overview', active: true },
  { label: 'Students', href: '#students', active: false },
  { label: 'Courses', href: '#courses', active: false },
  { label: 'Academic Term', href: '#term', active: false },
];

export default function App() {
  return (
    <div className="app-shell">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Fall 2026–27 Academic Cohort & Course Enrollment Overview"
        navLinks={NAV_LINKS}
      />
      <main className="dashboard-main">
        <p className="section-subtitle">Loading dashboard sections...</p>
      </main>
    </div>
  );
}
