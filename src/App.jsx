import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Footer from './components/Footer.jsx';
import ScrollTopButton from './components/ScrollTopButton.jsx';
import {
  FOOTER_DATA,
  HERO_CONTENT,
  NAV_LINKS,
  SITE_BASE_LOCATION,
  SUN_SCHEDULE,
} from './data/siteData.js';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('tatry_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    try {
      localStorage.setItem('tatry_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Brak dostępu do localStorage
    }
  }, [darkMode]);

  const handleToggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <>
      <Header
        baseLocation={SITE_BASE_LOCATION}
        sunSchedule={SUN_SCHEDULE}
        navLinks={NAV_LINKS}
        darkMode={darkMode}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        <Hero
          tag={HERO_CONTENT.tag}
          title={HERO_CONTENT.title}
          description={HERO_CONTENT.description}
          bgImage={HERO_CONTENT.bgImage}
          actions={HERO_CONTENT.actions}
        />
      </main>

      <Footer
        brand={FOOTER_DATA.brand}
        description={FOOTER_DATA.description}
        linksTitle={FOOTER_DATA.linksTitle}
        links={FOOTER_DATA.links}
        copyright={FOOTER_DATA.copyright}
      />

      <ScrollTopButton />
    </>
  );
}

export default App;
