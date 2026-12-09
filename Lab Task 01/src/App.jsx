import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import DashboardHeader from './components/DashboardHeader.jsx';
import StatBadge from './components/StatBadge.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import StudentCard from './components/StudentCard.jsx';
import { STUDENTS } from './data/students.js';

const NAV_LINKS = [
  { label: 'Overview', href: '#overview', active: true },
  { label: 'Students', href: '#students', active: false },
  { label: 'Courses', href: '#courses', active: false },
  { label: 'Academic Term', href: '#term', active: false },
];

const FETCH_DELAY_MS = 1500;

/**
 * Computes summary metrics for the dashboard overview strip.
 */
function buildOverviewStats(students) {
  const totalStudents = students.length;
  const averageGpa = totalStudents
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / totalStudents).toFixed(2)
    : '0.00';
  const averageCredits = totalStudents
    ? Math.round(students.reduce((sum, s) => sum + s.credits, 0) / totalStudents)
    : 0;
  const uniqueCourses = new Set(
    students.flatMap((student) => student.courses.map((c) => c.courseName))
  ).size;

  return [
    { label: 'Total Students', value: totalStudents },
    { label: 'Average GPA', value: averageGpa },
    { label: 'Avg. Credits', value: averageCredits },
    { label: 'Active Courses', value: uniqueCourses },
  ];
}

/**
 * Returns a sorted copy of the filtered student array based on the active sort mode.
 */
function sortStudents(students, sortBy) {
  if (sortBy === 'name-asc') {
    return [...students].sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortBy === 'gpa-desc') {
    return [...students].sort((a, b) => b.gpa - a.gpa);
  }
  return students;
}

/**
 * Root application component managing simulated fetching, search, sorting, and favorites.
 */
export default function App({ initialStudents = STUDENTS }) {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favoriteIds, setFavoriteIds] = useState([]);

  // Simulate an asynchronous API fetch on mount
  useEffect(() => {
    const timerId = setTimeout(() => {
      setStudents(initialStudents);
      setIsLoading(false);
    }, FETCH_DELAY_MS);

    return () => clearTimeout(timerId);
  }, [initialStudents]);

  // Derive filtered and sorted student lists from state
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredStudents = students.filter((student) => {
    if (!normalizedQuery) {
      return true;
    }
    return (
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.major.toLowerCase().includes(normalizedQuery)
    );
  });

  const displayedStudents = sortStudents(filteredStudents, sortBy);

  // Sync the browser tab title with the current displayed student count
  useEffect(() => {
    if (isLoading) {
      document.title = 'Dashboard — Loading Students...';
      return;
    }

    const count = filteredStudents.length;
    const noun = count === 1 ? 'Student' : 'Students';
    document.title = `Dashboard — ${count} ${noun}`;
  }, [isLoading, filteredStudents.length]);

  function handleFavoriteToggle(studentId, isNowFavorite) {
    setFavoriteIds((prevIds) => {
      if (isNowFavorite) {
        return prevIds.includes(studentId) ? prevIds : [...prevIds, studentId];
      }
      return prevIds.filter((id) => id !== studentId);
    });
  }

  const overviewStats = buildOverviewStats(students);

  return (
    <div className="app-shell">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Fall 2026–27 Academic Cohort & Course Enrollment Overview"
        navLinks={NAV_LINKS}
        favoriteCount={favoriteIds.length}
      />

      <main className="dashboard-main">
        <section id="overview" className="overview-section">
          <div>
            <h2 id="overview-heading" className="section-heading">
              Cohort Overview
            </h2>
            <p className="section-subtitle">
              Snapshot of academic standing and active enrollments for the current semester.
            </p>
          </div>

          <div className="overview-stats">
            {overviewStats.map((stat) => (
              <StatBadge
                key={stat.label}
                label={stat.label}
                value={isLoading ? '—' : stat.value}
                variant="highlight"
              />
            ))}
          </div>
        </section>

        <section id="students" className="roster-section">
          <div className="roster-header">
            <div>
              <h2 id="students-heading" className="section-heading">
                Enrolled Students
              </h2>
              <p className="section-subtitle">
                {isLoading
                  ? 'Fetching student records from academic directory...'
                  : `Showing ${displayedStudents.length} of ${students.length} undergraduate students.`}
              </p>
            </div>

            <div className="dashboard-controls">
              <SearchBar query={searchQuery} onQueryChange={setSearchQuery} />
              <SortControls sortBy={sortBy} onSortChange={setSortBy} />
            </div>
          </div>

          {isLoading ? (
            <div
              className="loading-state"
              role="progressbar"
              aria-busy="true"
              aria-label="Loading student records"
            >
              <div className="loading-spinner" aria-hidden="true" />
              <p className="loading-state__text">Loading student records...</p>
            </div>
          ) : displayedStudents.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state__text">No matching students found</p>
              <p className="empty-state__hint">
                Try searching a different name or major, or clear the search filter.
              </p>
              <button
                type="button"
                className="sort-controls__btn"
                onClick={() => setSearchQuery('')}
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="student-grid">
              {displayedStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  id={student.id}
                  name={student.name}
                  avatar={student.avatar}
                  gpa={student.gpa}
                  major={student.major}
                  credits={student.credits}
                  courses={student.courses}
                  initialFavorite={favoriteIds.includes(student.id)}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer id="term" className="dashboard-footer">
        <span>APWT Fall 2026–27 — Interactive Student Dashboard (Lab 01 &amp; Lab 02)</span>
        <span>Luxury Emerald &amp; Champagne Theme</span>
      </footer>
    </div>
  );
}

App.propTypes = {
  initialStudents: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      avatar: PropTypes.string.isRequired,
      gpa: PropTypes.number.isRequired,
      major: PropTypes.string.isRequired,
      credits: PropTypes.number,
      courses: PropTypes.arrayOf(
        PropTypes.shape({
          courseName: PropTypes.string.isRequired,
          color: PropTypes.string,
        })
      ),
    })
  ),
};
