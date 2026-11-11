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
    </section>
  );
}