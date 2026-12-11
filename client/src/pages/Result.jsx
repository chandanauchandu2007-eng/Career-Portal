import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { AREAS, rankCareers } from "../careerWeights.js";
import { pick, pickCareerText } from "../utils.js";

export default function Result() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const { token } = useAuth();
  const [scores, setScores] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);
  const [error, setError] = useState("");
  const [aiAdvice, setAiAdvice] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([
      api("/api/test/results/latest", { token }).catch((err) => {
        if (err.message === "No test taken yet") return null;
        throw err;
      }),
      api("/api/careers"),
    ])
      .then(([result, careers]) => {
        if (ignore) return;
        if (!result) {
          setMissing(true);
          return;
        }
        setScores(result.scores);
        setMatches(rankCareers(careers, result.scores));
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [token]);

  if (loading) return <p>{t("loading")}</p>;
  if (error) return <p className="error">{error}</p>;
  if (missing) {
    return (
      <div className="empty">
        <p>{t("noResultYet")}</p>
        <Link to="/test" className="btn-primary btn-link">{t("takeTest")}</Link>
      </div>
    );
  }

  const getAiAdvice = async () => {
    setAiLoading(true);
    setAiAdvice("");
    try {
      const interests = matches
        .flatMap((item) => item.topAreas)
        .map((area) => t(`area_${area}`))
        .join(", ");
      const result = await api("/api/careers/recommend", {
        method: "POST",
        body: { scores, interests },
      });
      setAiAdvice(result.recommendation);
    } catch (err) {
      setAiAdvice(err.message);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div>
      <section className="detail">
        <h2>{t("resultTitle")}</h2>
        <h3>{t("yourProfile")}</h3>
        {AREAS.map((a) => (
          <div className="bar-row" key={a}>
            <span className="bar-label">{t(`area_${a}`)}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${scores[a]}%` }} />
            </div>
            <strong>{scores[a]}%</strong>
          </div>
        ))}
      </section>

      <h2 className="section-title">{t("topMatches")}</h2>
      <div className="grid">
        {matches.map(({ career, match, topAreas }) => (
          <Link key={career._id} to={`/careers/${career.slug}`} className="card">
            <span className="badge badge-high">{t("matchPercent", { value: match })}</span>
            <h3>{pickCareerText(career, "title", lang, t)}</h3>
            <p className="card-summary">{pickCareerText(career, "summary", lang, t)}</p>
            <p className="why">
              {t("whyMatch", { areas: topAreas.map((a) => t(`area_${a}`)).join(", ") })}
            </p>
          </Link>
        ))}
      </div>

      <section className="ai-recommendation">
        <span className="section-kicker">{t("aiCareerGuide")}</span>
        <h3>{t("personalizedExplanation")}</h3>
        <p>{t("personalizedExplanationLead")}</p>
        <button className="btn-primary" type="button" onClick={getAiAdvice} disabled={aiLoading}>
          {aiLoading ? t("pleaseWait") : t("explainMatches")}
        </button>
        {aiAdvice && <div className="ai-response">{aiAdvice}</div>}
      </section>

      <p className="note">{t("testNote")}</p>
      <Link to="/test" className="back-link">{t("retake")}</Link>
    </div>
  );
}