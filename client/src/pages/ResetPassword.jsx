import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { api } from "../api.js";

export default function ResetPassword() {
  const { t } = useTranslation();
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleReset = async (event) => {
    event.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError(t("passwordMismatch"));
      return;
    }
    setBusy(true);
    try {
      await api("/api/auth/reset-password", {
        method: "POST",
        body: { token, password },
      });
      navigate("/login", { state: { passwordReset: true } });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-card">
      <h2>{t("resetPasswordTitle")}</h2>
      <form onSubmit={handleReset}>
        <label>{t("newPassword")}</label>
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={6} required />

        <label>{t("confirmPassword")}</label>
        <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} minLength={6} required />

        {error && <p className="error">{error}</p>}
        <button className="btn-primary" type="submit" disabled={busy}>
          {busy ? t("pleaseWait") : t("resetPassword")}
        </button>
      </form>
      <p className="auth-switch">
        <Link to="/login">{t("backToLogin")}</Link>
      </p>
    </div>
  );
}
