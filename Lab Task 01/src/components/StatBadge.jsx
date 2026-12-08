import PropTypes from 'prop-types';

/**
 * Displays a compact label-value pair for metrics such as GPA or Credits.
 */
export default function StatBadge({ label, value, variant = 'default' }) {
  const badgeClass =
    variant === 'highlight' ? 'stat-badge stat-badge--highlight' : 'stat-badge';

  return (
    <div className={badgeClass}>
      <span className="stat-badge__label">{label}</span>
      <span className="stat-badge__value">{value}</span>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  variant: PropTypes.oneOf(['default', 'highlight']),
};
