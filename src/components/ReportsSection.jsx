import { useEffect, useMemo, useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ReportsSection({ initialReports, trailOptions, conditionOptions }) {
  const [reports, setReports] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tatry_reports_react_v1'));
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // Ignoruj błąd localStorage
    }
    return initialReports;
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [trail, setTrail] = useState('');
  const [condition, setCondition] = useState(conditionOptions[0].id);
  const [desc, setDesc] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [conditionFilter, setConditionFilter] = useState('wszystkie');

  useEffect(() => {
    try {
      localStorage.setItem('tatry_reports_react_v1', JSON.stringify(reports));
    } catch {
      // Brak dostępu do localStorage
    }
  }, [reports]);

  const conditionMap = useMemo(() => {
    const map = {};
    conditionOptions.forEach((opt) => {
      map[opt.id] = opt;
    });
    return map;
  }, [conditionOptions]);

  const visibleReports = useMemo(() => {
    if (conditionFilter === 'wszystkie') return reports;
    return reports.filter((r) => r.condition === conditionFilter);
  }, [reports, conditionFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    setSubmittedSuccess(false);

    if (name.trim().length < 2) {
      nextErrors.name = 'Podaj imię lub nick (minimum 2 znaki).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Wprowadź poprawny adres e-mail.';
    }
    if (!trail) {
      nextErrors.trail = 'Wybierz szlak z listy.';
    }
    if (desc.trim().length < 15) {
      nextErrors.desc = 'Opis warunków musi mieć co najmniej 15 znaków.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const newReport = {
      id: `rep-${Date.now()}`,
      author: name.trim(),
      trail,
      condition,
      description: desc.trim(),
    };

    setReports((prev) => [newReport, ...prev]);
    setName('');
    setEmail('');
    setTrail('');
    setCondition(conditionOptions[0].id);
    setDesc('');
    setSubmittedSuccess(true);
  };

  return (
    <section id="relacja" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Podziel się swoimi warunkami ze szlaku</h2>
          <p>
            Wróciłeś z Tatr? Dodaj swój komunikat o warunkach i czasie przejścia na tablicę poniżej.
          </p>
        </div>

        <div className="form-grid">
          <form id="trail-report-form" className="report-form" noValidate onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="rep-name">Twoje imię lub nick *</label>
              <input
                type="text"
                id="rep-name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="np. Mateusz"
                required
              />
              {errors.name && (
                <small className="field-error" id="err-name">
                  {errors.name}
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="rep-email">Adres e-mail *</label>
              <input
                type="email"
                id="rep-email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="np. mateusz@domena.pl"
                required
              />
              {errors.email && (
                <small className="field-error" id="err-email">
                  {errors.email}
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="rep-trail">Który szlak przeszedłeś? *</label>
              <select
                id="rep-trail"
                name="trail"
                value={trail}
                onChange={(e) => setTrail(e.target.value)}
                required
              >
                <option value="">-- Wybierz szlak z listy --</option>
                {trailOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.trail && (
                <small className="field-error" id="err-trail">
                  {errors.trail}
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="rep-condition">Warunki pogodowe na szlaku *</label>
              <select
                id="rep-condition"
                name="condition"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              >
                {conditionOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="rep-desc">
                Opis aktualnych warunków na szlaku (min. 15 znaków) *
              </label>
              <textarea
                id="rep-desc"
                name="desc"
                rows={4}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Napisz, jakie były warunki na szlaku i czy czas pokrywał się z tabliczkami..."
                required
              />
              {errors.desc && (
                <small className="field-error" id="err-desc">
                  {errors.desc}
                </small>
              )}
            </div>

            <button type="submit" className="btn btn-primary">
              Opublikuj relację na stronie
            </button>

            {submittedSuccess && (
              <p id="form-success" className="form-success">
                ✅ Twoja relacja została dodana do tablicy obok.
              </p>
            )}
          </form>

          <div className="reports-board">
            <div className="reports-board-header">
              <h3>Ostatnie relacje z trasy ({visibleReports.length})</h3>
              <div className="reports-filter-row" role="group" aria-label="Filtr warunków">
                <button
                  type="button"
                  className={`filter-btn filter-btn-sm ${conditionFilter === 'wszystkie' ? 'active' : ''}`}
                  onClick={() => setConditionFilter('wszystkie')}
                >
                  Wszystkie
                </button>
                {conditionOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`filter-btn filter-btn-sm ${conditionFilter === opt.id ? 'active' : ''}`}
                    onClick={() => setConditionFilter(opt.id)}
                  >
                    {opt.label.split(' ')[0]} {opt.id}
                  </button>
                ))}
              </div>
            </div>

            <div id="reports-list" className="reports-list">
              {visibleReports.length === 0 ? (
                <p className="no-results">Brak relacji dla wybranego filtra warunków.</p>
              ) : (
                visibleReports.map((report) => {
                  const condMeta = conditionMap[report.condition] || conditionOptions[0];
                  return (
                    <article key={report.id} className="report-card">
                      <div className="report-meta">
                        <strong>{report.author}</strong>
                        <span className={`badge ${condMeta.badgeClass}`}>{condMeta.label}</span>
                      </div>
                      <p className="report-trail-name">Szlak: {report.trail}</p>
                      <p>{report.description}</p>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ReportsSection;
