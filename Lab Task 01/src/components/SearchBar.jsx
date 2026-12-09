import { useId } from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable live search input for filtering dashboard items.
 */
export default function SearchBar({
  query,
  onQueryChange,
  label = 'Search Students',
  placeholder = 'Search by name or major...',
}) {
  const inputId = useId();

  return (
    <div className="search-bar">
      <label className="search-bar__label" htmlFor={inputId}>
        {label}
      </label>

      <div className="search-bar__field">
        <svg
          className="search-bar__icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>

        <input
          id={inputId}
          type="search"
          className="search-bar__input"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
        />

        {query && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={() => onQueryChange('')}
            aria-label="Clear search query"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

SearchBar.propTypes = {
  query: PropTypes.string.isRequired,
  onQueryChange: PropTypes.func.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
};
