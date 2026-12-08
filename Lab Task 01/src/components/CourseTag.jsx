import PropTypes from 'prop-types';

const TAG_PALETTES = {
  blue: {
    bg: '#eff6ff',
    border: '#bfdbfe',
    text: '#1e40af',
  },
  emerald: {
    bg: '#ecfdf5',
    border: '#a7f3d0',
    text: '#065f46',
  },
  amber: {
    bg: '#fffbeb',
    border: '#fde68a',
    text: '#92400e',
  },
  purple: {
    bg: '#f5f3ff',
    border: '#ddd6fe',
    text: '#5b21b6',
  },
  rose: {
    bg: '#fff1f2',
    border: '#fecdd3',
    text: '#9f1239',
  },
  teal: {
    bg: '#f0fdfa',
    border: '#99f6e4',
    text: '#115e59',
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
