import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { api } from "../api.js";
import { pickCareerText } from "../utils.js";

export default function CareerDetail() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const [career, setCareer] = useState(null);
  const [error, setError] = useState("");

  const translationKey = (value) =>
    String(value).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

  useEffect(() => {
    let ignore = false;
    setCareer(null);
    setError("");
    api(`/api/careers/${slug}`)
      .then((data) => {
        if (!ignore) setCareer(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });
    return () => {
      ignore = true;
    };
  }, [slug]);

  return (
    <div>
      <Link to="/careers" className="back-link">← {t("back")}</Link>

      {error && <p className="error">{error}</p>}
      {!career && !error && <p>{t("loading")}</p>}

      {career && (
        <article className="detail">
          <h1>{pickCareerText(career, "title", lang, t)}</h1>
          <p>{pickCareerText(career, "summary", lang, t)}</p>

          <div className="stats">
            <div className="stat">
              <span>{t("stream")}</span>
              <strong>{t(`stream_${career.stream}`)}</strong>
            </div>
            <div className="stat">
              <span>{t("salary")}</span>
              <strong>{t("salaryLPA", { value: career.avgSalaryLPA })}</strong>
            </div>
            <div className="stat">
              <span>{t("demand")}</span>
              <strong>{t(`demand_${career.demand}`)}</strong>
            </div>
            <div className="stat">
              <span>{t("duration")}</span>
              <strong>{t(`duration_${translationKey(career.duration)}`, { defaultValue: career.duration })}</strong>
            </div>
          </div>

          <h3>{t("skills")}</h3>
          <div className="chips">
            {career.skills.map((s) => (
              <span className="chip" key={s}>
                {t(`skill_${translationKey(s)}`, { defaultValue: s })}
              </span>
            ))}
          </div>

          <h3>{t("exams")}</h3>
          <div className="chips">
            {career.exams.map((e) => (
              <span className="chip" key={e}>
                {t(`exam_${translationKey(e)}`, { defaultValue: e })}
              </span>
            ))}
          </div>

          <p className="note">{t("salaryNote")}</p>
        </article>
      )}
    </div>
  );
}