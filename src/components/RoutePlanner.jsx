import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import {
  buildAdjacency,
  findShortestTrailPath,
  haversineKm,
  INITIAL_TATRA_NODES,
  PACE_OPTIONS,
  ROUTE_PRESETS,
  TRAIL_EDGES,
} from '../data/mapData.js';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function RoutePlanner() {
  const [nodes, setNodes] = useState(INITIAL_TATRA_NODES);
  const [customEdges, setCustomEdges] = useState([]);
  const [selectedSequence, setSelectedSequence] = useState(ROUTE_PRESETS[0].sequence);
  const [waypointFilter, setWaypointFilter] = useState('');
  const [paceFactor, setPaceFactor] = useState('1.0');
  const [customClickMode, setCustomClickMode] = useState(false);

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const drawnLayersRef = useRef([]);
  const markersRef = useRef({});
  const customClickModeRef = useRef(customClickMode);
  const nodesRef = useRef(nodes);
  const customCounterRef = useRef(1);

  useEffect(() => {
    customClickModeRef.current = customClickMode;
  }, [customClickMode]);

  useEffect(() => {
    nodesRef.current = nodes;
  }, [nodes]);

  const toggleOrAppendNode = useCallback((nodeId) => {
    setSelectedSequence((prev) => {
      if (prev.length > 0 && prev[prev.length - 1] === nodeId) {
        return prev.slice(0, -1);
      }
      return [...prev, nodeId];
    });
  }, []);

  const adjacency = useMemo(
    () => buildAdjacency(nodes, [...TRAIL_EDGES, ...customEdges]),
    [nodes, customEdges]
  );

  const routeSummary = useMemo(() => {
    if (selectedSequence.length < 2) {
      return {
        hasRoute: false,
        pathText:
          'Wybierz co najmniej 2 punkty z listy lub kliknij pinezki na mapie, aby podświetlić szlak.',
        backtrackedSegments: [],
        segments: [],
        boundsCoords: [],
        totalKm: 0,
        totalClimb: 0,
        hrs: 0,
        mins: 0,
        gotPoints: 0,
      };
    }

    let totalKm = 0;
    let totalClimb = 0;
    const firstNode = nodes[selectedSequence[0]];
    const fullNodePathNames = firstNode ? [firstNode.name] : [];
    const traversedEdgesCount = {};
    const backtrackedSegments = [];
    const segments = [];
    const boundsCoords = [];

    for (let i = 0; i < selectedSequence.length - 1; i++) {
      const startId = selectedSequence[i];
      const endId = selectedSequence[i + 1];
      if (startId === endId) continue;

      const steps = findShortestTrailPath(adjacency, startId, endId);
      if (steps && steps.length > 0) {
        steps.forEach((step) => {
          const n1 = nodes[step.from];
          const n2 = nodes[step.to];
          if (!n1 || !n2) return;

          fullNodePathNames.push(n2.name);
          totalKm += step.dist;

          const elevDiff = n2.elev - n1.elev;
          if (elevDiff > 0) {
            totalClimb += elevDiff;
          } else {
            totalClimb += Math.abs(Math.round(elevDiff * 0.2));
          }

          const edgeKey = [step.from, step.to].sort().join('--');
          traversedEdgesCount[edgeKey] = (traversedEdgesCount[edgeKey] || 0) + 1;
          const isBacktrack = traversedEdgesCount[edgeKey] > 1;
          const isCustom = Boolean(n1.isCustom || n2.isCustom);

          if (isBacktrack) {
            backtrackedSegments.push(`${n1.name} → ${n2.name}`);
          }

          segments.push({
            coords: step.coords,
            isBacktrack,
            isCustom,
          });
          step.coords.forEach((coord) => boundsCoords.push(coord));
        });
      }
    }

    totalKm = Math.round(totalKm * 10) / 10;
    totalClimb = Math.round(totalClimb);

    const pace = parseFloat(paceFactor) || 1.0;
    const gotPoints = Math.round(totalKm) + Math.round(totalClimb / 100);
    const baseHours = totalKm / 3.8 + totalClimb / 420;
    const adjustedHours = baseHours * pace;
    const hrs = Math.floor(adjustedHours);
    const mins = Math.round((adjustedHours - hrs) * 60);

    return {
      hasRoute: true,
      pathText: fullNodePathNames.join(' → '),
      backtrackedSegments,
      segments,
      boundsCoords,
      totalKm,
      totalClimb,
      hrs,
      mins,
      gotPoints,
    };
  }, [selectedSequence, nodes, adjacency, paceFactor]);

  // Inicjalizacja mapy Leaflet
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 17,
      attribution: '&copy; OpenStreetMap',
    });
    const topoLayer = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
      maxZoom: 17,
      attribution: '&copy; OpenTopoMap',
    });

    const map = L.map(mapContainerRef.current, {
      center: [49.245, 19.975],
      zoom: 12,
      layers: [osmLayer],
    });

    L.control
      .layers({
        'Mapa Standardowa (OSM)': osmLayer,
        'Mapa Turystyczna / Topo': topoLayer,
      })
      .addTo(map);

    map.on('click', (e) => {
      if (!customClickModeRef.current) return;

      const lat = Number(e.latlng.lat.toFixed(4));
      const lng = Number(e.latlng.lng.toFixed(4));
      const currentNodes = nodesRef.current;

      let nearestId = 'kuznice';
      let minDist = Infinity;
      Object.values(currentNodes).forEach((n) => {
        const d = haversineKm(lat, lng, n.lat, n.lng);
        if (d < minDist) {
          minDist = d;
          nearestId = n.id;
        }
      });

      const nearestNode = currentNodes[nearestId];
      const counter = customCounterRef.current;
      customCounterRef.current += 1;

      const customId = `custom_${counter}`;
      const customNode = {
        id: customId,
        name: `Własny punkt #${counter}`,
        elev: nearestNode.elev,
        lat,
        lng,
        group: 'Własny punkt',
        isCustom: true,
      };

      const edgeDist = Math.max(0.3, Math.round(minDist * 1.35 * 10) / 10);

      setNodes((prev) => ({ ...prev, [customId]: customNode }));
      setCustomEdges((prev) => [
        ...prev,
        { from: customId, to: nearestId, dist: edgeDist, via: [], isCustomEdge: true },
      ]);
      setSelectedSequence((prev) => [...prev, customId]);
    });

    mapInstanceRef.current = map;
    const markersMap = markersRef.current;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      drawnLayersRef.current = [];
      Object.keys(markersMap).forEach((key) => delete markersMap[key]);
    };
  }, []);

  // Synchronizacja pinezek dla wszystkich węzłów (w tym dodanych kliknięciem)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    Object.values(nodes).forEach((node) => {
      if (markersRef.current[node.id]) return;
      const marker = L.marker([node.lat, node.lng]).addTo(map);
      marker.bindPopup(
        `<strong>${node.name}</strong><br>Wysokość: ${node.elev} m n.p.m.<br><em>Kliknij pinezkę, aby dodać do trasy</em>`
      );
      marker.on('click', () => {
        toggleOrAppendNode(node.id);
      });
      markersRef.current[node.id] = marker;
    });
  }, [nodes, toggleOrAppendNode]);

  // Rysowanie trasy i dopasowanie widoku mapy
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    drawnLayersRef.current.forEach((layer) => map.removeLayer(layer));
    drawnLayersRef.current = [];

    routeSummary.segments.forEach((seg) => {
      let lineStyle = { color: '#e05a1b', weight: 5, opacity: 0.9 };
      if (seg.isCustom) {
        lineStyle = { color: '#16a34a', weight: 4, dashArray: '4, 7', opacity: 0.95 };
      } else if (seg.isBacktrack) {
        lineStyle = { color: '#2563eb', weight: 5, dashArray: '10, 8', opacity: 0.95 };
      }
      const poly = L.polyline(seg.coords, lineStyle).addTo(map);
      drawnLayersRef.current.push(poly);
    });

    if (routeSummary.boundsCoords.length >= 2) {
      map.fitBounds(routeSummary.boundsCoords, { padding: [35, 35] });
    }
  }, [routeSummary]);

  const filteredNodes = useMemo(() => {
    const q = waypointFilter.trim().toLowerCase();
    return Object.values(nodes).filter((node) => {
      if (!q) return true;
      return `${node.name} ${node.group} ${node.elev}`.toLowerCase().includes(q);
    });
  }, [nodes, waypointFilter]);

  const handleCheckboxChange = (nodeId, checked) => {
    setSelectedSequence((prev) => {
      if (checked) return [...prev, nodeId];
      return prev.filter((id) => id !== nodeId);
    });
  };

  const handleLoopRoute = () => {
    setSelectedSequence((prev) => {
      if (prev.length < 2) return prev;
      if (prev[0] === prev[prev.length - 1]) return prev;
      return [...prev, prev[0]];
    });
  };

  const handleUndoPoint = () => {
    setSelectedSequence((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
  };

  const handleClearRoute = () => {
    setSelectedSequence([]);
  };

  return (
    <section id="planer" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Interaktywna Mapa Szlaków i Kreator Trasy</h2>
          <p>
            Wybieraj miejsca z listy 33 punktów TPN (w tym Orla Perć i Szpiglasowy Wierch), klikaj
            pinezki na mapie lub dodaj <strong>własny punkt w dowolnym miejscu na mapie</strong>.
            System automatycznie poprowadzi trasę po siatce szlaków i wyróżni odcinki powrotne, jeśli
            trzeba się cofnąć tym samym szlakiem.
          </p>
        </div>

        <div className="preset-bar">
          <span>Gotowe trasy:</span>
          {ROUTE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="btn-preset"
              onClick={() => setSelectedSequence([...preset.sequence])}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="planner-grid">
          <div className="planner-controls">
            <h3>1. Wybierz punkty (w kolejności marszu):</h3>
            <p className="planner-hint">
              Klikaj punkty w takiej kolejności, w jakiej chcesz je odwiedzić (baza 33 miejsc +
              własne kliknięcia na mapie):
            </p>

            <div className="waypoint-search-wrap">
              <label htmlFor="waypoint-filter" className="sr-only">
                Filtruj listę miejsc
              </label>
              <input
                type="search"
                id="waypoint-filter"
                value={waypointFilter}
                onChange={(e) => setWaypointFilter(e.target.value)}
                placeholder="Filtruj listę miejsc (np. Orla Perć, Kozi Wierch, Krzyżne, Szpiglasowy)..."
              />
            </div>

            <div className="waypoints-list" id="waypoints-list">
              {filteredNodes.map((node) => {
                const occurrences = [];
                selectedSequence.forEach((seqId, idx) => {
                  if (seqId === node.id) occurrences.push(idx + 1);
                });
                const isSelected = occurrences.length > 0;

                return (
                  <div
                    key={node.id}
                    className={`waypoint-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => toggleOrAppendNode(node.id)}
                  >
                    <div className="waypoint-item-left">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => handleCheckboxChange(node.id, e.target.checked)}
                        aria-label={`Wybierz punkt ${node.name}`}
                      />
                      <span>
                        <strong>{node.name}</strong> ({node.elev} m)
                      </span>
                    </div>

                    {isSelected && (
                      <span
                        className="waypoint-order-badge"
                        title="Kolejność odwiedzania na trasie"
                      >
                        {occurrences.join(', ')}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pace-selector">
              <label htmlFor="route-pace">Styl przejścia (tabliczki są orientacyjne):</label>
              <select
                id="route-pace"
                value={paceFactor}
                onChange={(e) => setPaceFactor(e.target.value)}
              >
                {PACE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="planner-actions">
              <button
                type="button"
                id="loop-route-btn"
                className="btn btn-outline"
                onClick={handleLoopRoute}
              >
                🔄 Domknij pętlę do startu
              </button>
              <button
                type="button"
                id="undo-point-btn"
                className="btn btn-outline"
                onClick={handleUndoPoint}
              >
                ↩️ Cofnij ostatni
              </button>
              <button
                type="button"
                id="clear-route-btn"
                className="btn btn-outline"
                onClick={handleClearRoute}
              >
                🗑️ Wyczyść
              </button>
            </div>
          </div>

          <div className="planner-map-wrapper">
            <div className="map-toolbar">
              <button
                type="button"
                id="custom-click-mode-btn"
                className={`btn-map-tool ${customClickMode ? 'active' : ''}`}
                onClick={() => setCustomClickMode((prev) => !prev)}
              >
                📍 Tryb dodawania własnego punktu kliknięciem na mapie:{' '}
                <strong>
                  {customClickMode ? 'WŁĄCZONY (kliknij dowolny punkt na mapie)' : 'WYŁĄCZONY'}
                </strong>
              </button>
              <div className="map-legend">
                <span className="legend-item">
                  <i className="line-main" /> Główny przebieg szlaku
                </span>
                <span className="legend-item">
                  <i className="line-back" /> Odcinek powrotny (cofanie się tym samym szlakiem)
                </span>
                <span className="legend-item">
                  <i className="line-custom" /> Odcinek do własnego punktu
                </span>
              </div>
            </div>

            <div
              ref={mapContainerRef}
              id="tatra-map"
              className="tatra-map"
              aria-label="Interaktywna mapa szlaków w Tatrach"
            />

            <div className="route-summary" id="route-summary" aria-live="polite">
              <h3>Dokładny przebieg wyznaczonego szlaku:</h3>
              <p id="route-path-text" className="route-path">
                {routeSummary.pathText}
              </p>

              {routeSummary.backtrackedSegments.length > 0 && (
                <p id="route-backtrack-info" className="route-backtrack-info">
                  🔄{' '}
                  <strong>
                    Wykryto odcinki powrotne (cofanie się tym samym szlakiem – niebieska przerywana
                    linia na mapie):
                  </strong>{' '}
                  {routeSummary.backtrackedSegments.join(' | ')}
                </p>
              )}

              <div className="summary-cards">
                <div className="sum-card">
                  <span>Dystans szlaku</span>
                  <strong id="sum-dist">{routeSummary.totalKm.toFixed(1)} km</strong>
                </div>
                <div className="sum-card">
                  <span>Suma podejść</span>
                  <strong id="sum-elev">+{routeSummary.totalClimb} m</strong>
                </div>
                <div className="sum-card">
                  <span>Szacowany czas</span>
                  <strong id="sum-time">
                    {routeSummary.hrs}h {String(routeSummary.mins).padStart(2, '0')}m
                  </strong>
                </div>
                <div className="sum-card">
                  <span>Punkty GOT</span>
                  <strong id="sum-got">{routeSummary.gotPoints} pkt</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoutePlanner;
