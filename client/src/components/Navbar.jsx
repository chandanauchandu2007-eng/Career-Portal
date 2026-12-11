import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [text, setText] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const q = text.trim();
    navigate(q ? `/careers?q=${encodeURIComponent(q)}` : "/careers");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">{t("appName")}</Link>

        <form className="search-form" onSubmit={handleSearch}>
          <button className="search-submit" type="submit" aria-label={t("searchPlaceholder")}>
            <span aria-hidden="true">⌕</span>
          </button>
          <input
            className="search"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
          />
        </form>

        <div className="navbar-actions">
          {user ? (
            <>
              <Link className="account-link" to="/dashboard">{user.name}</Link>
              <button className="account-button" onClick={logout}>{t("logout")}</button>
            </>
          ) : (
            <>
              <Link className="account-link" to="/login">{t("login")}</Link>
              <Link className="account-button" to="/register">{t("signup")}</Link>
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
        </div>
      </div>
      <div className="nav-secondary">
        <nav className="nav-secondary-inner" aria-label={t("home")}>
          <Link to="/">{t("home")}</Link>
          <Link to="/careers">{t("careers")}</Link>
          <Link to="/test">{t("test")}</Link>
          <Link to="/calendar">{t("calendar")}</Link>
          <Link to="/counselors">{t("counselors")}</Link>
          <Link to="/alerts">{t("alerts")}</Link>
          <Link to="/trends">{t("trends")}</Link>
          <Link to="/about">{t("about")}</Link>
        </nav>
      </div>
    </header>
  );
}