import { useContext, useEffect } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext, ThemeProvider } from './context/ThemeContext.jsx';
import { StudentContext, StudentProvider } from './context/StudentContext.jsx';
import DashboardHeader from './components/DashboardHeader.jsx';
import StatBadge from './components/StatBadge.jsx';
import AddStudentForm from './components/AddStudentForm.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import StudentCard from './components/StudentCard.jsx';
import { STUDENTS } from './data/students.js';

const NAV_LINKS = [
  { label: 'Overview', href: '#overview', active: true },
  { label: 'Add Student', href: '#register', active: false },
  { label: 'Students', href: '#students', active: false },
  { label: 'Academic Term', href: '#term', active: false },
];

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
 * Inner dashboard layout consuming ThemeContext and StudentContext.
 */
function DashboardContent() {
  const { theme } = useContext(ThemeContext);
  const {
    students,
    filteredStudents,
    displayedStudents,
    isLoading,
    setSearchQuery,
  } = useContext(StudentContext);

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

  const overviewStats = buildOverviewStats(students);
  const shellClassName =
    theme === 'dark' ? 'app-shell theme-dark' : 'app-shell';

  return (
    <div className={shellClassName}>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Fall 2026–27 Academic Cohort & Course Enrollment Overview"
        navLinks={NAV_LINKS}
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

        <AddStudentForm />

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
              <SearchBar />
              <SortControls />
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
          ) : students.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state__text">No students in the roster</p>
              <p className="empty-state__hint">
                Use the registration form above to add a new student.
              </p>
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
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer id="term" className="dashboard-footer">
        <span>APWT Fall 2026–27 — Student Dashboard (Labs 01–03)</span>
        <span>Luxury Emerald &amp; Champagne Theme</span>
      </footer>
    </div>
  );
}

/**
 * Root application component wrapping the dashboard in ThemeProvider and StudentProvider.
 */
export default function App({ initialStudents = STUDENTS }) {
  return (
    <ThemeProvider>
      <StudentProvider initialStudents={initialStudents}>
        <DashboardContent />
      </StudentProvider>
    </ThemeProvider>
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
