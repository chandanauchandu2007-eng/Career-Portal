import { useTranslation } from "react-i18next";

export default function Trends() {
  const { t } = useTranslation();
  const trends = [
    { icon: "AI", title: t("trendAI"), demand: t("demandVeryHigh"), text: t("trendAIText"), color: "mint" },
    { icon: "☁", title: t("trendCloud"), demand: t("demandHigh"), text: t("trendCloudText"), color: "blue" },
    { icon: "♡", title: t("trendHealth"), demand: t("demandHigh"), text: t("trendHealthText"), color: "peach" },
    { icon: "₿", title: t("trendGreen"), demand: t("demandGrowing"), text: t("trendGreenText"), color: "yellow" },
    { icon: "▣", title: t("trendBusiness"), demand: t("demandHigh"), text: t("trendBusinessText"), color: "lavender" },
  ];

  return (
    <div className="portal-page">
      <div className="resource-hero">
        <p>{t("trendsEyebrow")}</p>
        <h1>{t("trendsTitle")}</h1>
        <span>{t("trendsSubtitle")}</span>
      </div>
      <section className="trends-grid">
        {trends.map((trend) => (
          <article className={`trend-card ${trend.color}`} key={trend.title}>
            <span className="trend-icon">{trend.icon}</span>
            <div>
              <h2>{trend.title}</h2>
              <p>{trend.text}</p>
              <strong>{trend.demand} {t("demandSuffix")}</strong>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
