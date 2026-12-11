import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { t } = useTranslation();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [recentEmails] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recentEmails") || "[]");
    } catch {
      return [];
    }
  });

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await register(form);
      const normalizedEmail = form.email.trim().toLowerCase();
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
      <h2>{t("signupTitle")}</h2>
      <form onSubmit={handleSubmit}>
        <label>{t("name")}</label>
        <input type="text" value={form.name} onChange={update("name")} required />

        <label>{t("email")}</label>
        <input
          type="email"
          value={form.email}
          onChange={update("email")}
          list="recent-register-emails"
          autoComplete="email"
          required
        />
        <datalist id="recent-register-emails">
          {recentEmails.map((item) => <option key={item} value={item} />)}
        </datalist>

        <label>{t("password")}</label>
        <input type="password" value={form.password} onChange={update("password")} minLength={6} required />

        <label>{t("iAm")}</label>
        <select value={form.role} onChange={update("role")}>
          <option value="student">{t("role_student")}</option>
          <option value="counselor">{t("role_counselor")}</option>
          <option value="institution">{t("role_institution")}</option>
          <option value="admin">{t("role_admin")}</option>
        </select>

        {error && <p className="error">{error}</p>}

        <button className="btn-primary" type="submit" disabled={busy}>
          {busy ? t("pleaseWait") : t("signup")}
        </button>
      </form>
      <p className="auth-switch">
        {t("haveAccount")} <Link to="/login">{t("login")}</Link>
      </p>
    </div>
  );
}