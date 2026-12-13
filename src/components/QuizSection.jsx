import { useState } from 'react';

function pickRandomQuestions(bank, count = 8) {
  const shuffled = [...bank];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

function QuizSection({ questions }) {
  const [currentQuestions, setCurrentQuestions] = useState(() => pickRandomQuestions(questions, 8));
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelectOption = (questionIndex, optionIndex) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleDrawNewSet = () => {
    setCurrentQuestions(pickRandomQuestions(questions, 8));
    setSelectedAnswers({});
    setSubmitted(false);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const score = submitted
    ? currentQuestions.reduce(
        (acc, q, idx) => (selectedAnswers[idx] === q.answer ? acc + 1 : acc),
        0
      )
    : 0;
  const percent = Math.round((score / currentQuestions.length) * 100);

  return (
    <section id="quiz" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Quiz wiedzy o Tatrach (Losowane 8 z 30 pytań)</h2>
          <p>
            Za każdym razem system losuje 8 pytań z bazy 30 zagadnień dotyczących topografii szlaków
            z Zakopanego, czasów przejść, Orlej Perci, Czerwonych Wierchów oraz zasad bezpieczeństwa
            TOPR.
          </p>
        </div>

        <div className="quiz-box" id="quiz-box">
          <form id="quiz-form" onSubmit={handleSubmit}>
            <div id="quiz-questions-container" className="quiz-questions-container">
              {currentQuestions.map((item, qIdx) => {
                const chosenIdx = selectedAnswers[qIdx];

                return (
                  <div key={`${item.q}-${qIdx}`} className="quiz-question">
                    <p>
                      <strong>
                        {qIdx + 1}. {item.q}
                      </strong>
                    </p>
                    {item.options.map((optText, optIdx) => {
                      let labelClass = '';
                      if (submitted) {
                        if (optIdx === item.answer) {
                          labelClass = 'correct-opt';
                        } else if (chosenIdx === optIdx) {
                          labelClass = 'wrong-opt';
                        }
                      }

                      return (
                        <label key={optText} className={labelClass}>
                          <input
                            type="radio"
                            name={`quiz_q_${qIdx}`}
                            value={optIdx}
                            checked={chosenIdx === optIdx}
                            onChange={() => handleSelectOption(qIdx, optIdx)}
                          />{' '}
                          {optText}
                        </label>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            <div className="quiz-actions">
              <button type="submit" className="btn btn-primary">
                Sprawdź mój wynik
              </button>
              <button
                type="button"
                id="quiz-new-set"
                className="btn btn-outline"
                onClick={handleDrawNewSet}
              >
                🎲 Wylosuj nowe 8 pytań (z puli 30)
              </button>
            </div>
          </form>

          {submitted && (
            <div id="quiz-result" className="quiz-result" aria-live="polite">
              🏆 Twój wynik:{' '}
              <strong>
                {score} / {currentQuestions.length} poprawnych odpowiedzi ({percent}%)
              </strong>{' '}
              (odpowiedziano na {answeredCount}/{currentQuestions.length}). Poprawne odpowiedzi
              zostały podświetlone na zielono powyżej!
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default QuizSection;
