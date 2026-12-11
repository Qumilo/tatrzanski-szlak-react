import { useState } from 'react';
import TopBar from './TopBar.jsx';
import Navigation from './Navigation.jsx';

function Header({
  baseLocation,
  sunSchedule,
  navLinks,
  darkMode,
  onToggleTheme,
  favoritesCount = 0,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="fixed-header-wrap">
      <TopBar baseLocation={baseLocation} sunSchedule={sunSchedule} />

      <header className="site-header">
        <div className="container header-inner">
          <a href="#start" className="logo" onClick={handleCloseMenu}>
            ⛰️ Tatrzański<span>Szlak</span>
          </a>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? 'active' : ''}`}
            id="menu-toggle"
            aria-label={menuOpen ? 'Zamknij menu nawigacyjne' : 'Otwórz menu nawigacyjne'}
            aria-expanded={menuOpen}
            onClick={handleToggleMenu}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>

          <Navigation
            links={navLinks}
            isOpen={menuOpen}
            onClose={handleCloseMenu}
            darkMode={darkMode}
            onToggleTheme={onToggleTheme}
            favoritesCount={favoritesCount}
          />
        </div>
      </header>
    </div>
  );
}

export default Header;
