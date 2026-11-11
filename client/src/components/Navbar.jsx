import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">{t("appName")}</Link>

        <input
          className="search"
          type="text"
          placeholder={t("searchPlaceholder")}
        />

        <nav className="nav-links">
          {user ? (
            <>
              <Link to="/dashboard">{user.name}</Link>
              <button className="link-btn" onClick={logout}>{t("logout")}</button>
            </>
          ) : (
            <>
              <Link to="/login">{t("login")}</Link>
              <Link to="/register">{t("signup")}</Link>
            </>
          )}
          <select
            className="lang-select"
            aria-label={t("language")}
            value={i18n.resolvedLanguage}
            onChange={(e) => i18n.changeLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="kn">ಕನ್ನಡ</option>
          </select>
        </nav>
      </div>
    </header>
  );
}