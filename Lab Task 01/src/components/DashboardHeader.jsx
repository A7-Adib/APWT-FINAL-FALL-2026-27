import PropTypes from 'prop-types';

/**
 * Top banner for the Student Dashboard with branding, navigation, and favorites count.
 */
export default function DashboardHeader({
  title,
  tagline,
  navLinks,
  favoriteCount = 0,
}) {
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
            <span className="favorites-summary__count">{favoriteCount}</span>
          </div>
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
  favoriteCount: PropTypes.number,
};
