import { useEffect } from 'react';
import { assetUrl } from '../utils/assetUrl.js';

function LightboxModal({ items, currentIndex, onClose, onPrev, onNext }) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !currentItem) return null;

  return (
    <div
      id="lightbox-modal"
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Powiększone zdjęcie"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="lightbox-close"
        id="lightbox-close"
        aria-label="Zamknij podgląd"
        onClick={onClose}
      >
        &times;
      </button>

      <button
        type="button"
        className="lightbox-nav lightbox-prev"
        id="lightbox-prev"
        aria-label="Poprzednie zdjęcie"
        onClick={onPrev}
      >
        &#10094;
      </button>

      <div className="lightbox-content">
        <img
          id="lightbox-img"
          src={assetUrl(currentItem.image)}
          alt={currentItem.caption || currentItem.alt || 'Powiększone zdjęcie z Tatr'}
        />
        <p id="lightbox-caption">
          {currentItem.caption} ({currentIndex + 1} / {items.length})
        </p>
      </div>

      <button
        type="button"
        className="lightbox-nav lightbox-next"
        id="lightbox-next"
        aria-label="Następne zdjęcie"
        onClick={onNext}
      >
        &#10095;
      </button>
    </div>
  );
}

export default LightboxModal;
