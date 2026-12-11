import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();
  return (
    <div className="portal-page">
      <div className="resource-hero"><p>{t("aboutEyebrow")}</p><h1>{t("aboutTitle")}</h1></div>
      <section className="about-grid">
        <article><span>01</span><h2>{t("aboutProblemTitle")}</h2><p>{t("aboutProblemText")}</p></article>
        <article><span>02</span><h2>{t("aboutObjectiveTitle")}</h2><p>{t("aboutObjectiveText")}</p></article>
        <article><span>03</span><h2>{t("aboutOutcomeTitle")}</h2><p>{t("aboutOutcomeText")}</p></article>
      </section>
      <div className="about-actions"><Link className="ppt-primary" to="/test">{t("startDiscovery")}</Link><Link className="ppt-secondary" to="/careers">{t("exploreCareers")}</Link></div>
    </div>
  );
}
