import { useMemo, useState } from 'react';
import { assetUrl } from '../utils/assetUrl.js';

function GallerySection({ images, stages, onOpenLightbox }) {
  const [activeStage, setActiveStage] = useState('wszystkie');

  const filteredImages = useMemo(() => {
    if (activeStage === 'wszystkie') return images;
    return images.filter((img) => img.stage === activeStage);
  }, [images, activeStage]);

  const handleKeyOpen = (e, imageId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenLightbox(imageId);
    }
  };

  return (
    <section id="galeria" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Moje zdjęcia z trasy (Autorska galeria)</h2>
          <p>
            Kadry wykonane osobiście podczas przejścia trasy z Kuźnic przez Dolinę Gąsienicową,
            Beskid i Czerwone Wierchy. Filtruj zdjęcia według etapu wędrówki lub kliknij dowolny
            kadr, aby otworzyć go w pełnym rozmiarze.
          </p>
        </div>

        <div
          className="gallery-filter-bar"
          role="group"
          aria-label="Filtrowanie zdjęć według etapu trasy"
        >
          {stages.map((stage) => {
            const count =
              stage.id === 'wszystkie'
                ? images.length
                : images.filter((img) => img.stage === stage.id).length;

            return (
              <button
                key={stage.id}
                type="button"
                className={`filter-btn ${activeStage === stage.id ? 'active' : ''}`}
                onClick={() => setActiveStage(stage.id)}
              >
                {stage.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="gallery-grid" id="gallery-grid">
          {filteredImages.map((item) => (
            <figure
              key={item.id}
              className="gallery-item gallery-trigger"
              tabIndex={0}
              role="button"
              aria-label={`Powiększ zdjęcie: ${item.title}`}
              onClick={() => onOpenLightbox(item.id)}
              onKeyDown={(e) => handleKeyOpen(e, item.id)}
            >
              <img src={assetUrl(item.image)} alt={item.alt} loading="lazy" />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
