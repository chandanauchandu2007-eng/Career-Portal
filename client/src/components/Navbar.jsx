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
          <input
            className="search"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t("searchPlaceholder")}
          />
        </form>

        <nav className="nav-links">
          <Link to="/careers">{t("careers")}</Link>
          <Link to="/test">{t("test")}</Link>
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