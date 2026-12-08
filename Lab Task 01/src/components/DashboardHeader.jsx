import PropTypes from 'prop-types';

/**
 * Top banner for the Student Dashboard with branding and primary navigation.
 */
export default function DashboardHeader({ title, tagline, navLinks }) {
  return (
    <header className="dashboard-header">
      <div className="dashboard-header__inner">
        <div className="dashboard-header__brand">
          <h1 className="dashboard-header__title">{title}</h1>
          <p className="dashboard-header__tagline">{tagline}</p>
        </div>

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
