import { assetUrl } from '../utils/assetUrl.js';

function TrailCard({ trail, isFavorite, onToggleFavorite }) {
  return (
    <article className={`trail-card ${isFavorite ? 'trail-card-saved' : ''}`}>
      <div className="trail-img-wrap">
        <img
          src={assetUrl(trail.image)}
          alt={trail.alt}
          className="trail-img"
          loading="lazy"
        />
        <button
          type="button"
          className={`fav-trail-btn ${isFavorite ? 'saved' : ''}`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(trail.id)}
        >
          {isFavorite ? '❤️ W moim planie' : '🤍 Planuję przejść'}
        </button>
      </div>

      <div className="trail-body">
        {trail.badges.length > 1 ? (
          <div className="badge-row">
            {trail.badges.map((badge) => (
              <span key={badge.text} className={`badge badge-${badge.variant}`}>
                {badge.text}
              </span>
            ))}
          </div>
        ) : (
          <span className={`badge badge-${trail.badges[0].variant}`}>
            {trail.badges[0].text}
          </span>
        )}

        <h3>{trail.title}</h3>
        <p className="trail-start">
          <strong>Start:</strong> {trail.start}
        </p>
        <p>{trail.description}</p>

        <ul className="trail-stats">
          <li>⏱️ {trail.durationText}</li>
          <li>📏 {trail.distanceKm.toFixed(1).replace('.', ',')} km</li>
          <li>📈 +{trail.elevationM} m</li>
        </ul>
      </div>
    </article>
  );
}

export default TrailCard;
