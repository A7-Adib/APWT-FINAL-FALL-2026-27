import { useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from '../context/ThemeContext.jsx';
import { StudentContext } from '../context/StudentContext.jsx';

/**
 * Top banner for the Student Dashboard with branding, navigation, favorites count, and theme toggle.
 */
export default function DashboardHeader({ title, tagline, navLinks }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { favoriteIds } = useContext(StudentContext);
  const isDark = theme === 'dark';

  return (
    <header className="dashboard-header">
      <div className="dashboard-header__inner">
        <div className="dashboard-header__brand">
          <h1 className="dashboard-header__title">{title}</h1>
          <p className="dashboard-header__tagline">{tagline}</p>
        </div>

        <div className="dashboard-header__actions">
          <nav aria-label="Dashboard navigation">
            <ul className="dashboard-nav__list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="dashboard-nav__link"
                    aria-current={link.active ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="favorites-summary">
            <svg
              className="favorites-summary__icon"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z" />
            </svg>
            <span>Favorites</span>
            <span className="favorites-summary__count">{favoriteIds.length}</span>
          </div>

          <button
            type="button"
            className="theme-toggle"
            aria-pressed={isDark}
            onClick={toggleTheme}
          >
            {isDark ? (
              <svg
                className="theme-toggle__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
              </svg>
            ) : (
              <svg
                className="theme-toggle__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  navLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
      active: PropTypes.bool,
    })
  ).isRequired,
};
