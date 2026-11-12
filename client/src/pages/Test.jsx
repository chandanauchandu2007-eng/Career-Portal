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

  const done = Object.keys(answers).length;
  const total = QUESTIONS.length;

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
    <form className="test-card" onSubmit={handleSubmit}>
      <h2>{t("testTitle")}</h2>
      <p>{t("testIntro")}</p>

      <div className="progress">
        <div className="progress-bar" style={{ width: `${(done / total) * 100}%` }} />
      </div>
      <p className="progress-text">{t("progress", { done, total })}</p>

      {QUESTIONS.map((q, i) => (
        <fieldset key={q.id} className="question">
          <legend>{i + 1}. {t(`q${q.id}`)}</legend>
          <div className="scale">
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className={`scale-option ${answers[q.id] === n ? "selected" : ""}`}>
                <input
                  type="radio"
                  name={`q${q.id}`}
                  value={n}
                  checked={answers[q.id] === n}
                  onChange={() => setAnswers({ ...answers, [q.id]: n })}
                />
                <span>{t(`scale_${n}`)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      {error && <p className="error">{error}</p>}

      <button className="btn-primary" type="submit" disabled={done < total || busy}>
        {busy ? t("submitting") : t("submitTest")}
      </button>
    </form>
  );
}