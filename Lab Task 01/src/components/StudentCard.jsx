import PropTypes from 'prop-types';
import StatBadge from './StatBadge.jsx';
import CourseTag from './CourseTag.jsx';

/**
 * Displays an individual student's profile summary, key metrics, and enrolled courses.
 */
export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits = 0,
  courses = [],
}) {
  return (
    <article className="student-card">
      <header className="student-card__header">
        <img
          className="student-card__avatar"
          src={avatar}
          alt={`${name} profile avatar`}
        />
        <div className="student-card__identity">
          <h3 className="student-card__name">{name}</h3>
          <p className="student-card__meta">{major}</p>
          <span className="student-card__id">ID: {id}</span>
        </div>
      </header>

      <div className="student-card__stats">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <section className="student-card__courses" aria-label={`Courses for ${name}`}>
        <h4 className="student-card__courses-label">Enrolled Courses</h4>
        <div className="course-tag-list">
          {courses.map((course) => (
            <CourseTag
              key={course.courseName}
              courseName={course.courseName}
              color={course.color}
            />
          ))}
        </div>
      </section>
    </article>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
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
};
