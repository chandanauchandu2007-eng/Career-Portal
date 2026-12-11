import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { QUESTIONS, scoreAnswers } from "../careerWeights.js";

export default function Test() {
  const { t } = useTranslation();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [answers, setAnswers] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [current, setCurrent] = useState(0);

  const done = Object.keys(answers).length;
  const total = QUESTIONS.length;
  const question = QUESTIONS[current];

  const setAnswer = (value) => {
    setAnswers((previous) => ({ ...previous, [question.id]: value }));
  };

  const goNext = () => setCurrent((index) => Math.min(index + 1, total - 1));
  const goPrevious = () => setCurrent((index) => Math.max(index - 1, 0));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("/api/test/results", {
        method: "POST",
        token,
        body: { scores: scoreAnswers(answers) },
      });
      navigate("/results");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="assessment-page">
      <form className="assessment-card" onSubmit={handleSubmit}>
        <div className="assessment-head">
          <div>
            <span className="assessment-kicker">{t("careerDiscovery")}</span>
            <h2>{t("testTitle")}</h2>
          </div>
          <span className="assessment-count">{current + 1} / {total}</span>
        </div>

        <p className="assessment-intro">{t("testIntro")}</p>
        <div className="assessment-progress" aria-label={t("progress", { done, total })}>
          <div style={{ width: `${((current + 1) / total) * 100}%` }} />
        </div>

        <fieldset className="assessment-question" key={question.id}>
          <span className="question-type">{t(`questionType_${question.type}`)}</span>
          <legend>{t(`q${question.id}`)}</legend>

          {question.type === "rating" && (
            <div className="assessment-scale">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className={answers[question.id] === n ? "selected" : ""}>
                  <input type="radio" name={`q${question.id}`} value={n} checked={answers[question.id] === n} onChange={() => setAnswer(n)} />
                  <strong>{n}</strong>
                  <span>{t(`scale_${n}`)}</span>
                </label>
              ))}
            </div>
          )}

          {question.type !== "rating" && (
            <div className="assessment-options">
              {[1, 2, 3, 4].map((n) => (
                <label key={n} className={answers[question.id] === n ? "selected" : ""}>
                  <input type="radio" name={`q${question.id}`} value={n} checked={answers[question.id] === n} onChange={() => setAnswer(n)} />
                  <span className="option-letter">{String.fromCharCode(64 + n)}</span>
                  <span>{t(`q${question.id}_option_${n}`)}</span>
                </label>
              ))}
            </div>
          )}
        </fieldset>

        {error && <p className="error">{error}</p>}

        <div className="assessment-actions">
          <button type="button" className="assessment-back" onClick={goPrevious} disabled={current === 0}>
            {t("previousQuestion")}
          </button>
          {current < total - 1 ? (
            <button type="button" className="assessment-next" onClick={goNext} disabled={!answers[question.id]}>
              {t("nextQuestion")} <span aria-hidden="true">→</span>
            </button>
          ) : (
            <button className="assessment-next" type="submit" disabled={done < total || busy}>
              {busy ? t("submitting") : t("submitTest")} <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}