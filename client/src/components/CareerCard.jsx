import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { pick } from "../utils.js";

export default function CareerCard({ career }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;

  return (
    <Link to={`/careers/${career.slug}`} className="card">
      <span className={`badge badge-${career.demand}`}>{t(`demand_${career.demand}`)}</span>
      <h3>{pick(career.title, lang)}</h3>
      <p className="card-summary">{pick(career.summary, lang)}</p>
      <div className="card-meta">
        <span>{t(`stream_${career.stream}`)}</span>
        <strong>{t("salaryLPA", { value: career.avgSalaryLPA })}</strong>
      </div>
    </Link>
  );
}