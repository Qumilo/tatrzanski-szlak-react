import { useState } from 'react';

function FaqSection({ items }) {
  const [openIds, setOpenIds] = useState([]);

  const handleToggle = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Praktyczne pytania przed wyjściem w Tatry (FAQ)</h2>
          <p>Rozwiń pytanie, aby przeczytać wskazówki z moich wyjść na szlaki z Zakopanego.</p>
        </div>

        <div className="faq-list">
          {items.map((item) => {
            const isOpen = openIds.includes(item.id);

            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => handleToggle(item.id)}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
