import PropTypes from 'prop-types';
import DashboardHeader from './components/DashboardHeader.jsx';
import StatBadge from './components/StatBadge.jsx';
import StudentCard from './components/StudentCard.jsx';
import { STUDENTS } from './data/students.js';

const NAV_LINKS = [
  { label: 'Overview', href: '#overview', active: true },
  { label: 'Students', href: '#students', active: false },
  { label: 'Courses', href: '#courses', active: false },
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
 * Root application component composing the Student Dashboard UI shell.
 */
export default function App({ students = STUDENTS }) {
  const overviewStats = buildOverviewStats(students);

  return (
    <div className="app-shell">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Fall 2026–27 Academic Cohort & Course Enrollment Overview"
        navLinks={NAV_LINKS}
      />

      <main className="dashboard-main">
        <section id="overview" className="overview-section" aria-labelledby="overview-heading">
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
                value={stat.value}
                variant="highlight"
              />
            ))}
          </div>
        </section>

        <section id="students" className="roster-section" aria-labelledby="students-heading">
          <div>
            <h2 id="students-heading" className="section-heading">
              Enrolled Students
            </h2>
            <p className="section-subtitle">
              Showing {students.length} undergraduate students across computing majors.
            </p>
          </div>

          <div className="student-grid">
            {students.map((student) => (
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
        </section>
      </main>

      <footer id="term" className="dashboard-footer">
        <span>APWT Fall 2026–27 — Lab Task 01 (Foundation UI)</span>
        <span>Static React Component Shell</span>
      </footer>
    </div>
  );
}

App.propTypes = {
  students: PropTypes.arrayOf(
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
