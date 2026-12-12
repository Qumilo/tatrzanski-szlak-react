import { useMemo, useState } from 'react';
import TrailCard from './TrailCard.jsx';

function formatMinutes(totalMinutes) {
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${hrs}h ${String(mins).padStart(2, '0')} min`;
}

function TrailCatalog({ trails, favoriteIds, onToggleFavorite, onClearFavorites }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('wszystkie');
  const [sortBy, setSortBy] = useState('default');

  const filterButtons = useMemo(
    () => [
      { id: 'wszystkie', label: `Wszystkie (${trails.length})` },
      { id: 'ulubione', label: `❤️ Planuję przejść (${favoriteIds.length})` },
      {
        id: 'moje',
        label: `⭐ Moje trasy GPS (${trails.filter((t) => t.categories.includes('moje')).length})`,
      },
      {
        id: 'latwy',
        label: `Łatwe – doliny i regle (${trails.filter((t) => t.categories.includes('latwy')).length})`,
      },
      {
        id: 'sredni',
        label: `Średnie – wierchy i oswajanie łańcuchów (${trails.filter((t) => t.categories.includes('sredni')).length})`,
      },
      {
        id: 'trudny',
        label: `Trudne – wysokogórskie (${trails.filter((t) => t.categories.includes('trudny')).length})`,
      },
      {
        id: 'lancuchy',
        label: `⛓️ Z łańcuchami (${trails.filter((t) => t.categories.includes('lancuchy')).length})`,
      },
    ],
    [trails, favoriteIds.length]
  );

  const savedStats = useMemo(() => {
    const savedTrails = trails.filter((t) => favoriteIds.includes(t.id));
    return {
      count: savedTrails.length,
      totalKm: savedTrails.reduce((sum, t) => sum + t.distanceKm, 0),
      totalElev: savedTrails.reduce((sum, t) => sum + t.elevationM, 0),
      totalMins: savedTrails.reduce((sum, t) => sum + t.durationMinutes, 0),
    };
  }, [trails, favoriteIds]);

  const filteredTrails = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = trails.filter((trail) => {
      const matchesCategory =
        activeFilter === 'wszystkie'
          ? true
          : activeFilter === 'ulubione'
            ? favoriteIds.includes(trail.id)
            : trail.categories.includes(activeFilter);

      if (!matchesCategory) return false;
      if (!query) return true;

      const searchableText = [
        trail.title,
        trail.start,
        trail.description,
        ...trail.badges.map((b) => b.text),
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });

    const sorted = [...matched];
    if (sortBy === 'dist-asc') sorted.sort((a, b) => a.distanceKm - b.distanceKm);
    if (sortBy === 'dist-desc') sorted.sort((a, b) => b.distanceKm - a.distanceKm);
    if (sortBy === 'elev-desc') sorted.sort((a, b) => b.elevationM - a.elevationM);
    if (sortBy === 'time-asc') sorted.sort((a, b) => a.durationMinutes - b.durationMinutes);
    return sorted;
  }, [trails, searchQuery, activeFilter, favoriteIds, sortBy]);

  return (
    <section id="szlaki" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Katalog 16 szlaków z Zakopanego i okolic</h2>
          <p>
            Pełen przekrój tatrzańskich tras – od spacerowych dolin, przez średnie szlaki z
            krótkimi łańcuchami idealne na rozgrzewkę i przyzwyczajenie do ekspozycji, aż po
            ekstremalną Orlą Perć. Zaznaczaj ulubione trasy, aby ułożyć własny plan wyjazdu.
          </p>
        </div>

        {savedStats.count > 0 && (
          <div className="trip-plan-banner" role="region" aria-label="Podsumowanie zapisanych szlaków">
            <div className="trip-plan-info">
              <strong>❤️ Twój plan wyjazdu ({savedStats.count} {savedStats.count === 1 ? 'szlak' : savedStats.count < 5 ? 'szlaki' : 'szlaków'}):</strong>
              <span>📏 Łącznie {savedStats.totalKm.toFixed(1).replace('.', ',')} km</span>
              <span>📈 +{savedStats.totalElev} m podejść</span>
              <span>⏱️ ok. {formatMinutes(savedStats.totalMins)}</span>
            </div>
            <div className="trip-plan-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() =>
                  setActiveFilter((prev) => (prev === 'ulubione' ? 'wszystkie' : 'ulubione'))
                }
              >
                {activeFilter === 'ulubione' ? 'Pokaż wszystkie szlaki' : 'Pokaż tylko mój plan'}
              </button>
              <button type="button" className="btn-link" onClick={onClearFavorites}>
                Wyczyść plan
              </button>
            </div>
          </div>
        )}

        <div className="trails-toolbar">
          <div className="search-box">
            <label htmlFor="trail-search" className="sr-only">
              Szukaj szlaku
            </label>
            <input
              type="search"
              id="trail-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Szukaj szlaku (np. Orla Perć, łańcuchy, Szpiglasowy, Czerwone Wierchy, Kuźnice)..."
            />
          </div>

          <div className="sort-box">
            <label htmlFor="trail-sort" className="sr-only">
              Sortuj szlaki
            </label>
            <select
              id="trail-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sortowanie szlaków"
            >
              <option value="default">Sortowanie: domyślne</option>
              <option value="dist-asc">Dystans: od najkrótszych</option>
              <option value="dist-desc">Dystans: od najdłuższych</option>
              <option value="elev-desc">Podejścia: największe przewyższenie</option>
              <option value="time-asc">Czas: od najszybszych</option>
            </select>
          </div>

          <div
            className="filter-controls"
            role="group"
            aria-label="Filtrowanie szlaków według trudności"
          >
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                className={`filter-btn ${activeFilter === btn.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(btn.id)}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {filteredTrails.length === 0 ? (
          <p id="no-results-msg" className="no-results">
            {activeFilter === 'ulubione' && favoriteIds.length === 0
              ? 'Nie masz jeszcze zapisanych szlaków w planie wyjazdu. Kliknij „🤍 Planuję przejść” na wybranych kartach.'
              : 'Brak szlaków pasujących do wpisanej frazy. Wyczyść pole wyszukiwania lub zmień filtr.'}
          </p>
        ) : (
          <div className="trails-grid" id="trails-grid">
            {filteredTrails.map((trail) => (
              <TrailCard
                key={trail.id}
                trail={trail}
                isFavorite={favoriteIds.includes(trail.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default TrailCatalog;
