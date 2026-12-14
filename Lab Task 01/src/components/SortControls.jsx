import { useContext, useId } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from '../context/StudentContext.jsx';

const DEFAULT_SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'gpa-desc', label: 'GPA (High–Low)' },
];

/**
 * Reusable button group for switching the active student list sort order via StudentContext.
 */
export default function SortControls({ options = DEFAULT_SORT_OPTIONS }) {
  const groupLabelId = useId();
  const { sortBy, setSortBy } = useContext(StudentContext);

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
            onClick={() => setSortBy(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

SortControls.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
};
