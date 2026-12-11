import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();
  const features = [
    { icon: "◎", title: t("featureAptitudeTitle"), text: t("featureAptitudeText"), to: "/test" },
    { icon: "▣", title: t("featureCareersTitle"), text: t("featureCareersText"), to: "/careers" },
    { icon: "◷", title: t("featureAlertsTitle"), text: t("featureAlertsText"), to: "/alerts" },
    { icon: "♙", title: t("featureCounselorsTitle"), text: t("featureCounselorsText"), to: "/counselors" },
  ];
  const journey = [
    { number: "1", title: t("journey1Title"), text: t("journey1Text"), icon: "◎" },
    { number: "2", title: t("journey2Title"), text: t("journey2Text"), icon: "⌕" },
    { number: "3", title: t("journey3Title"), text: t("journey3Text"), icon: "✦" },
    { number: "4", title: t("journey4Title"), text: t("journey4Text"), icon: "▥" },
    { number: "5", title: t("journey5Title"), text: t("journey5Text"), icon: "♙" },
    { number: "6", title: t("journey6Title"), text: t("journey6Text"), icon: "↗" },
  ];

  return (
    <div className="ppt-home">
      <section className="ppt-hero">
        <div className="ppt-width ppt-hero-grid">
          <div className="ppt-hero-copy">
            <p className="ppt-eyebrow"><span /> {t("homeGuidanceEyebrow")}</p>
            <h1>{t("homeHeroLine1")}<br />{t("homeHeroLine2")} <em>{t("homeHeroStudent")}</em></h1>
            <p>{t("homeHeroLead")}</p>
            <div className="ppt-hero-actions">
              <Link className="ppt-primary" to="/test">{t("homeTakeTest")} <span>→</span></Link>
              <Link className="ppt-secondary" to="/careers">{t("exploreCareers")} <span>↗</span></Link>
            </div>
          </div>

          <div className="ppt-hero-visual">
            <div className="journey-badge"><strong>{t("careerViewNumber")}</strong><span>{t("careerView")}</span></div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <span className="orbit-dot dot-one" />
            <span className="orbit-dot dot-two" />
            <span className="orbit-dot dot-three" />
            <div className="hero-quote"><span>✦</span><b>{t("heroRightPath")}<br />{t("heroRightFuture")}</b></div>
          </div>
        </div>
      </section>

      <section className="ppt-section ppt-width">
        <div className="ppt-heading">
          <div><p>{t("toolkitEyebrow")}</p><h2>{t("toolkitTitle")}</h2></div>
          <p>{t("toolkitLead")}</p>
        </div>
        <div className="ppt-feature-grid">
          {features.map((feature) => (
            <Link className="ppt-feature" to={feature.to} key={feature.title}>
              <span className="ppt-feature-icon">{feature.icon}</span>
              <div><h3>{feature.title}</h3><p>{feature.text}</p></div>
              <span className="ppt-feature-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ppt-roles-wrap">
        <div className="ppt-section ppt-width">
          <div className="ppt-heading ppt-heading-light">
            <div><p>{t("builtEyebrow")}</p><h2>{t("builtTitle")}</h2></div>
          </div>
          <div className="ppt-role-grid">
            <article><span>🎓</span><h3>{t("role_student")}</h3><p>{t("studentRoleText")}</p><Link to="/register">{t("joinStudent")}</Link></article>
            <article><span>♙</span><h3>{t("role_counselor")}</h3><p>{t("counselorRoleText")}</p><Link to="/counselors">{t("meetCounselors")}</Link></article>
            <article><span>⌂</span><h3>{t("role_institution")}</h3><p>{t("institutionRoleText")}</p><Link to="/alerts">{t("viewOpportunities")}</Link></article>
          </div>
        </div>
      </section>

      <section className="ppt-section ppt-width">
        <div className="ppt-heading">
          <div><p>{t("journeyEyebrow")}</p><h2>{t("journeyTitle")}</h2></div>
          <p>{t("journeyLead")}</p>
        </div>
        <div className="ppt-journey">
          {journey.map((step) => (
            <div className="ppt-journey-step" key={step.number}>
              <span className="ppt-step-number">{step.number}</span>
              <span className="ppt-step-icon">{step.icon}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ppt-benefits ppt-width">
        <article>
          <span className="ppt-benefit-icon">◎</span>
          <h2>{t("benefitStudentsTitle")}</h2>
          <ul><li>{t("studentBenefit1")}</li><li>{t("studentBenefit2")}</li><li>{t("studentBenefit3")}</li></ul>
        </article>
        <article>
          <span className="ppt-benefit-icon">▣</span>
          <h2>{t("benefitInstitutionsTitle")}</h2>
          <ul><li>{t("institutionBenefit1")}</li><li>{t("institutionBenefit2")}</li><li>{t("institutionBenefit3")}</li></ul>
        </article>
      </section>

      <section className="ppt-cta ppt-width">
        <div><p>{t("ctaEyebrow")}</p><h2>{t("ctaTitle")}</h2></div>
        <Link className="ppt-primary" to="/test">{t("ctaButton")} <span>→</span></Link>
      </section>
    </div>
  );
}
