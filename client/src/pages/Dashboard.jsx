import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <section className="hero">
      <h1>{t("welcome", { name: user.name })}</h1>
      <p>
        {t("yourRole")}: <strong>{t(`role_${user.role}`)}</strong>
      </p>
      <div className="hero-actions">
        <Link to="/test" className="btn-primary btn-link">{t("takeTest")}</Link>
        <Link to="/results" className="btn-primary btn-link">{t("myResults")}</Link>
      </div>
    </section>
  );
}