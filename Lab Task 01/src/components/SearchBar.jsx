import { useContext, useId } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from '../context/StudentContext.jsx';

/**
 * Reusable live search input backed by StudentContext.
 */
export default function SearchBar({
  label = 'Search Students',
  placeholder = 'Search by name or major...',
}) {
  const inputId = useId();
  const { searchQuery, setSearchQuery } = useContext(StudentContext);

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
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
        />

        {searchQuery && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={() => setSearchQuery('')}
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
  label: PropTypes.string,
  placeholder: PropTypes.string,
};
