import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <h1>{t("heroTitle")}</h1>
      <p>{t("heroSubtitle")}</p>
      <div className="hero-actions">
        <Link to="/careers" className="btn-primary btn-link">{t("browseCareers")}</Link>
        <Link to="/test" className="btn-primary btn-link">{t("startTest")}</Link>
      </div>
    </section>
  );
}