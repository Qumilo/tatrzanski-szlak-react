import { assetUrl } from '../utils/assetUrl.js';

function GpsRoutesSection({ routes, signpostImages, onOpenLightbox }) {
  const handleKeyOpen = (e, imageId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenLightbox(imageId);
    }
  };

  return (
    <section id="moje-wyprawy" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Moje ostatnie przejścia z Zakopanego (Zapis GPS)</h2>
          <p>
            Podczas wyjazdu w Tatry ważne jest odpowiednie rozłożenie sił. Poniżej znajduje się
            zapis z mapy mojej trasy rozgrzewkowej po przyjeździe oraz głównej, prawie
            26-kilometrowej pętli wysokogórskiej (kliknij mapę, aby ją powiększyć).
          </p>
        </div>

        <div className="gps-grid">
          {routes.map((route) => (
            <article className="gps-card" key={route.id}>
              <div
                className="gps-img-wrap gallery-trigger"
                tabIndex={0}
                role="button"
                aria-label={`Powiększ mapę: ${route.title}`}
                onClick={() => onOpenLightbox(route.id)}
                onKeyDown={(e) => handleKeyOpen(e, route.id)}
              >
                <img src={assetUrl(route.image)} alt={route.alt} className="gps-img" />
                <span className="zoom-hint">🔍 Kliknij, aby powiększyć mapę</span>
              </div>
              <div className="gps-content">
                <span className={`badge badge-${route.badge.variant}`}>{route.badge.text}</span>
                <h3>{route.title}</h3>
                <p>{route.description}</p>
                <div className="gps-metrics">
                  {route.metrics.map((metric) => (
                    <div key={metric.label}>
                      <span>{metric.label}</span> <strong>{metric.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="signpost-box">
          <div className="signpost-text">
            <h3>⏱️ Czasy na tabliczkach TPN są orientacyjne – od czego zależy realny czas?</h3>
            <p>
              Wędrując granią (np. na Przełęczy pod Kopą Kondracką czy na Małołączniaku), na
              drogowskazach widać czasy przejść, takie jak <strong>Kasprowy Wierch 1h 55&apos;</strong>,{' '}
              <strong>Kopa Kondracka 40&apos;</strong> czy{' '}
              <strong>Ciemniak przez Krzesanicę 45&apos;</strong>. To szacunkowe wartości mapowe,
              które w praktyce różnią się w zależności od turysty:
            </p>
            <ul className="signpost-points">
              <li>
                <strong>Sposób przejścia i podziwianie widoków:</strong> Gdy idziesz w góry
                nacieszyć się chwilą, zatrzymać na grani i spokojnie porozglądać po panoramie,
                przejście naturalnie zajmie więcej czasu niż na tabliczce. Z kolei osoby idące
                szybkim tempem sportowym pokonają ten sam odcinek wyraźnie krócej.
              </li>
              <li>
                <strong>Długość trasy i narastające zmęczenie:</strong> Na 26-kilometrowej pętli
                przy ponad 2100 m podejść tempo w drugiej części dnia jest zupełnie inne niż podczas
                krótkiego wyjścia z doliny.
              </li>
              <li>
                <strong>Warunki pogodowe i terenowe:</strong> Chmury ograniczające widoczność na
                grani, mokra skała lub zatory przy łańcuchach wymagają ostrożniejszego stawiania
                kroków.
              </li>
            </ul>
          </div>
          <div className="signpost-images">
            {signpostImages.map((item) => (
              <figure
                key={item.id}
                className="signpost-fig gallery-trigger"
                tabIndex={0}
                role="button"
                aria-label={`Powiększ zdjęcie: ${item.shortCaption}`}
                onClick={() => onOpenLightbox(item.id)}
                onKeyDown={(e) => handleKeyOpen(e, item.id)}
              >
                <img src={assetUrl(item.image)} alt={item.alt} />
                <figcaption>{item.shortCaption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GpsRoutesSection;
