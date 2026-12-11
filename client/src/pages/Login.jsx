import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [recentEmails] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recentEmails") || "[]");
    } catch {
      return [];
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      const normalizedEmail = email.trim().toLowerCase();
      const updated = [normalizedEmail, ...recentEmails.filter((item) => item !== normalizedEmail)].slice(0, 5);
      localStorage.setItem("recentEmails", JSON.stringify(updated));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-card">
      <h2>{t("loginTitle")}</h2>
      {location.state?.passwordReset && (
        <p className="auth-success">{t("passwordResetSuccess")}</p>
      )}
      <form onSubmit={handleSubmit}>
        <label>{t("email")}</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          list="recent-login-emails"
          autoComplete="email"
          required
        />
        <datalist id="recent-login-emails">
          {recentEmails.map((item) => <option key={item} value={item} />)}
        </datalist>

        <label>{t("password")}</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        {error && <p className="error">{error}</p>}

        <button className="btn-primary" type="submit" disabled={busy}>
          {busy ? t("pleaseWait") : t("login")}
        </button>
      </form>
      <p className="auth-forgot">
        <Link to="/forgot-password">{t("forgotPassword")}</Link>
      </p>
      <p className="auth-switch">
        {t("noAccount")} <Link to="/register">{t("signup")}</Link>
      </p>
    </div>
  );
}