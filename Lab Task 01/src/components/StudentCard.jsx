import { useState } from 'react';
import PropTypes from 'prop-types';
import StatBadge from './StatBadge.jsx';
import CourseTag from './CourseTag.jsx';

/**
 * Displays an individual student's profile summary, favorite toggle, metrics, and courses.
 */
export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits = 0,
  courses = [],
  initialFavorite = false,
  onFavoriteToggle,
}) {
  const [isFavorite, setIsFavorite] = useState(initialFavorite);

  function handleFavoriteClick() {
    const nextFavorite = !isFavorite;
    setIsFavorite(nextFavorite);
    if (onFavoriteToggle) {
      onFavoriteToggle(id, nextFavorite);
    }
  }

  const cardClassName = isFavorite
    ? 'student-card student-card--favorite'
    : 'student-card';

  const buttonClassName = isFavorite
    ? 'favorite-toggle favorite-toggle--active'
    : 'favorite-toggle';

  return (
    <article className={cardClassName}>
      <header className="student-card__header">
        <div className="student-card__profile">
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
        </div>

        <button
          type="button"
          className={buttonClassName}
          aria-pressed={isFavorite}
          aria-label={`Favorite ${name}`}
          onClick={handleFavoriteClick}
        >
          <svg
            className="favorite-toggle__icon"
            viewBox="0 0 24 24"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5" />
          </svg>
          <span>Favorite</span>
        </button>
      </header>

      <div className="student-card__stats">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="student-card__courses">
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
      </div>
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
  initialFavorite: PropTypes.bool,
  onFavoriteToggle: PropTypes.func,
};
