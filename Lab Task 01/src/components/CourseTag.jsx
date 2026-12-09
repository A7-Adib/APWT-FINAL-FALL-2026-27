import PropTypes from 'prop-types';

const TAG_PALETTES = {
  blue: {
    bg: '#e3f5f1',
    border: '#7bd7c4',
    text: '#03403a',
  },
  emerald: {
    bg: '#e6f4ea',
    border: '#9bd3ae',
    text: '#1f4d36',
  },
  amber: {
    bg: '#fbf0e1',
    border: '#e8c494',
    text: '#5c4318',
  },
  purple: {
    bg: '#f2f3e8',
    border: '#c4c9a6',
    text: '#3f4722',
  },
  rose: {
    bg: '#f9ebe7',
    border: '#e5b8ad',
    text: '#6e2c21',
  },
  teal: {
    bg: '#e8f3f1',
    border: '#98c7be',
    text: '#03403a',
  },
};

/**
 * Renders a styled pill badge for an enrolled course.
 */
export default function CourseTag({ courseName, color = 'blue' }) {
  const palette = TAG_PALETTES[color];

  const customVars = palette
    ? {
        '--tag-bg': palette.bg,
        '--tag-border': palette.border,
        '--tag-text': palette.text,
      }
    : {
        '--tag-bg': '#f8fafc',
        '--tag-border': color,
        '--tag-text': color,
      };

  return (
    <span className="course-tag" style={customVars}>
      {courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string,
};
