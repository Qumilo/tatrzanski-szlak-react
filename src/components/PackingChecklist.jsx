import { useEffect, useState } from 'react';

function PackingChecklist({ defaultItems, presets }) {
  const [gearList, setGearList] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tatry_gear_react_v1'));
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // Ignoruj błąd odczytu localStorage
    }
    return defaultItems.map((item) => ({ ...item }));
  });

  const [newGearText, setNewGearText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('tatry_gear_react_v1', JSON.stringify(gearList));
    } catch {
      // Brak dostępu do localStorage
    }
  }, [gearList]);

  const checkedCount = gearList.filter((item) => item.checked).length;
  const progressPercent =
    gearList.length > 0 ? Math.round((checkedCount / gearList.length) * 100) : 0;

  const handleToggleItem = (id) => {
    setGearList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setGearList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    const trimmed = newGearText.trim();
    if (!trimmed) return;
    setGearList((prev) => [
      ...prev,
      { id: `custom-${Date.now()}`, text: trimmed, checked: false },
    ]);
    setNewGearText('');
  };

  const handleAddPreset = (presetItems) => {
    setGearList((prev) => {
      const existingLower = new Set(prev.map((item) => item.text.toLowerCase()));
      const additions = presetItems
        .filter((text) => !existingLower.has(text.toLowerCase()))
        .map((text, idx) => ({
          id: `preset-${Date.now()}-${idx}`,
          text,
          checked: false,
        }));
      return additions.length > 0 ? [...prev, ...additions] : prev;
    });
  };

  const handleReset = () => {
    setGearList(defaultItems.map((item) => ({ ...item })));
  };

  return (
    <section id="ekwipunek" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Co spakować w Tatry? (Lista ekwipunku)</h2>
          <p>
            Podstawowe wyposażenie, które warto mieć przy sobie przed wyjściem na szlak. Możesz
            odznaczać przygotowane rzeczy, dopisywać własne pozycje lub dodać gotowy zestaw na
            trudniejsze szlaki.
          </p>
        </div>

        <div className="checklist-box">
          <div className="checklist-header-bar">
            <div className="checklist-counter">
              Liczba pozycji na liście: <strong id="total-items-count">{gearList.length}</strong>
              <span className="counter-sep">|</span>
              Zaznaczone jako spakowane:{' '}
              <strong id="checked-items-count">{checkedCount}</strong> ({progressPercent}%)
            </div>
            <button type="button" id="reset-gear-btn" className="btn-link" onClick={handleReset}>
              Przywróć listę podstawową
            </button>
          </div>

          <div
            className="gear-progress-track"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Postęp pakowania plecaka"
          >
            <div className="gear-progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>

          <div className="gear-presets-row">
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="btn btn-outline"
                onClick={() => handleAddPreset(preset.items)}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <ul className="packing-list" id="packing-list">
            {gearList.map((item) => (
              <li key={item.id} className={`packing-item ${item.checked ? 'checked' : ''}`}>
                <label>
                  <input
                    type="checkbox"
                    className="gear-cb"
                    checked={item.checked}
                    onChange={() => handleToggleItem(item.id)}
                  />
                  <span>{item.text}</span>
                </label>
                <button
                  type="button"
                  className="remove-gear-btn"
                  aria-label={`Usuń pozycję: ${item.text}`}
                  onClick={() => handleRemoveItem(item.id)}
                >
                  &times;
                </button>
              </li>
            ))}
          </ul>

          <form id="add-gear-form" className="add-gear-form" onSubmit={handleAddItem}>
            <label htmlFor="new-gear-input" className="sr-only">
              Dopisz własną rzecz do listy
            </label>
            <input
              type="text"
              id="new-gear-input"
              value={newGearText}
              onChange={(e) => setNewGearText(e.target.value)}
              placeholder="Dopisz własną rzecz (np. Rękawiczki na łańcuchy, Kask wspinaczkowy, Termos)..."
              maxLength={60}
              required
            />
            <button type="submit" className="btn btn-primary">
              + Dopisz do listy
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default PackingChecklist;
