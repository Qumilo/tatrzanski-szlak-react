function Navigation({
  links,
  isOpen,
  onClose,
  darkMode,
  onToggleTheme,
  favoritesCount = 0,
}) {
  return (
    <nav className={`main-nav ${isOpen ? 'open' : ''}`} id="main-nav" aria-label="Główna nawigacja">
      <ul className="nav-list">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="nav-link" onClick={onClose}>
              {link.label}
              {link.href === '#szlaki' && favoritesCount > 0 && (
                <span className="nav-fav-badge" title="Zapisane szlaki w planie wyprawy">
                  ❤️ {favoritesCount}
                </span>
              )}
            </a>
          </li>
        ))}
        <li>
          <button
            id="theme-toggle"
            className="theme-btn"
            type="button"
            aria-label="Zmień motyw kolorystyczny"
            onClick={onToggleTheme}
          >
            {darkMode ? '☀️ Tryb dzienny' : '🌙 Tryb nocny'}
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
