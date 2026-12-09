import { useId } from 'react';
import PropTypes from 'prop-types';

const DEFAULT_SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'gpa-desc', label: 'GPA (High–Low)' },
];

/**
 * Reusable button group for switching the active student list sort order.
 */
export default function SortControls({
  sortBy,
  onSortChange,
  options = DEFAULT_SORT_OPTIONS,
}) {
  const groupLabelId = useId();

  return (
    <div className="sort-controls">
      <span id={groupLabelId} className="sort-controls__label">
        Sort Order
      </span>
      <div
        className="sort-controls__group"
        role="group"
        aria-labelledby={groupLabelId}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className="sort-controls__btn"
            aria-pressed={sortBy === option.value}
            onClick={() => onSortChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

SortControls.propTypes = {
  sortBy: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
};
