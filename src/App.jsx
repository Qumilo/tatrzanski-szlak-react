import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import GpsRoutesSection from './components/GpsRoutesSection.jsx';
import TrailCatalog from './components/TrailCatalog.jsx';
import RoutePlanner from './components/RoutePlanner.jsx';
import PackingChecklist from './components/PackingChecklist.jsx';
import GallerySection from './components/GallerySection.jsx';
import QuizSection from './components/QuizSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import ReportsSection from './components/ReportsSection.jsx';
import LightboxModal from './components/LightboxModal.jsx';
import Footer from './components/Footer.jsx';
import ScrollTopButton from './components/ScrollTopButton.jsx';
import {
  FOOTER_DATA,
  HERO_CONTENT,
  NAV_LINKS,
  SITE_BASE_LOCATION,
  SUN_SCHEDULE,
} from './data/siteData.js';
import { GPS_ROUTES, SIGNPOST_IMAGES, TRAILS } from './data/trailsData.js';
import { DEFAULT_GEAR_ITEMS, GEAR_PRESETS } from './data/gearData.js';
import { GALLERY_IMAGES, GALLERY_STAGES } from './data/galleryData.js';
import { QUIZ_QUESTIONS } from './data/quizData.js';
import {
  CONDITION_OPTIONS,
  FAQ_ITEMS,
  INITIAL_REPORTS,
  REPORT_TRAIL_OPTIONS,
} from './data/faqData.js';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('tatry_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [favoriteTrailIds, setFavoriteTrailIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tatry_favorites_v1'));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    try {
      localStorage.setItem('tatry_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Brak dostępu do localStorage
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('tatry_favorites_v1', JSON.stringify(favoriteTrailIds));
    } catch {
      // Brak dostępu do localStorage
    }
  }, [favoriteTrailIds]);

  const lightboxItems = useMemo(
    () => [
      ...GPS_ROUTES.map((r) => ({ id: r.id, image: r.image, alt: r.alt, caption: r.caption })),
      ...SIGNPOST_IMAGES.map((s) => ({
        id: s.id,
        image: s.image,
        alt: s.alt,
        caption: s.caption,
      })),
      ...GALLERY_IMAGES.map((g) => ({
        id: g.id,
        image: g.image,
        alt: g.alt,
        caption: g.caption,
      })),
    ],
    []
  );

  const handleToggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const handleToggleFavorite = (trailId) => {
    setFavoriteTrailIds((prev) =>
      prev.includes(trailId) ? prev.filter((id) => id !== trailId) : [...prev, trailId]
    );
  };

  const handleClearFavorites = () => {
    setFavoriteTrailIds([]);
  };

  const handleOpenLightbox = useCallback(
    (itemId) => {
      const idx = lightboxItems.findIndex((item) => item.id === itemId);
      if (idx !== -1) {
        setLightboxIndex(idx);
      }
    },
    [lightboxItems]
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + lightboxItems.length) % lightboxItems.length
    );
  }, [lightboxItems.length]);

  const handleNextLightbox = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % lightboxItems.length));
  }, [lightboxItems.length]);

  return (
    <>
      <Header
        baseLocation={SITE_BASE_LOCATION}
        sunSchedule={SUN_SCHEDULE}
        navLinks={NAV_LINKS}
        darkMode={darkMode}
        onToggleTheme={handleToggleTheme}
        favoritesCount={favoriteTrailIds.length}
      />

      <main>
        <Hero
          tag={HERO_CONTENT.tag}
          title={HERO_CONTENT.title}
          description={HERO_CONTENT.description}
          bgImage={HERO_CONTENT.bgImage}
          actions={HERO_CONTENT.actions}
        />

        <GpsRoutesSection
          routes={GPS_ROUTES}
          signpostImages={SIGNPOST_IMAGES}
          onOpenLightbox={handleOpenLightbox}
        />

        <TrailCatalog
          trails={TRAILS}
          favoriteIds={favoriteTrailIds}
          onToggleFavorite={handleToggleFavorite}
          onClearFavorites={handleClearFavorites}
        />

        <RoutePlanner />

        <PackingChecklist defaultItems={DEFAULT_GEAR_ITEMS} presets={GEAR_PRESETS} />

        <GallerySection
          images={GALLERY_IMAGES}
          stages={GALLERY_STAGES}
          onOpenLightbox={handleOpenLightbox}
        />

        <QuizSection questions={QUIZ_QUESTIONS} />

        <FaqSection items={FAQ_ITEMS} />

        <ReportsSection
          initialReports={INITIAL_REPORTS}
          trailOptions={REPORT_TRAIL_OPTIONS}
          conditionOptions={CONDITION_OPTIONS}
        />
      </main>

      <LightboxModal
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
      />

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
