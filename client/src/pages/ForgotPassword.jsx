import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { api } from "../api.js";

export default function ForgotPassword() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const result = await api("/api/auth/forgot-password", {
        method: "POST",
        body: { email },
      });
      setMessage(result.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-card">
      <h2>{t("forgotPasswordTitle")}</h2>
      <p className="auth-intro">{t("forgotPasswordIntro")}</p>
      <form onSubmit={handleSubmit}>
        <label>{t("email")}</label>
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        {error && <p className="error">{error}</p>}
        {message && <p className="auth-success">{message}</p>}
        <button className="btn-primary" type="submit" disabled={busy}>
          {busy ? t("pleaseWait") : t("sendResetLink")}
        </button>
      </form>
      <p className="auth-switch">
        <Link to="/login">{t("backToLogin")}</Link>
      </p>
    </div>
  );
}
