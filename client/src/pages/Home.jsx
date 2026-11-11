import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <h1>{t("heroTitle")}</h1>
      <p>{t("heroSubtitle")}</p>
      <button className="btn-primary">{t("startTest")}</button>
    </section>
  );
}