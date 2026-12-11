import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { pick } from "../utils.js";

const TYPES = ["exam", "scholarship", "placement"];
const LOCALES = { en: "en-IN", hi: "hi-IN", kn: "kn-IN" };

export default function Calendar() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const { user, token } = useAuth();
  const [events, setEvents] = useState([]);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [form, setForm] = useState({ title: "", type: "exam", date: "" });
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    api(`/api/events${type ? `?type=${type}` : ""}`)
      .then((data) => {
        if (!ignore) setEvents(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [type, reload]);

  const canAdd = user && (user.role === "institution" || user.role === "counselor");
  const daysLeft = (d) => Math.ceil((new Date(d) - Date.now()) / 864e5);

  const addEvent = async (e) => {
    e.preventDefault();
    setBusy(true);
    setFormError("");
    try {
      await api("/api/events", { method: "POST", token, body: form });
      setForm({ title: "", type: "exam", date: "" });
      setReload((n) => n + 1);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="results-head">
        <h2>{t("calTitle")}</h2>
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label={t("typeLabel")}>
          <option value="">{t("allTypes")}</option>
          {TYPES.map((x) => (
            <option key={x} value={x}>{t(`type_${x}`)}</option>
          ))}
        </select>
      </div>

      {canAdd && (
        <form className="detail add-event" onSubmit={addEvent}>
          <strong style={{ width: "100%" }}>{t("addEvent")}</strong>
          <div className="grow">
            <label>{t("eventTitle")}</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              maxLength={120}
              required
            />
          </div>
          <div>
            <label>{t("typeLabel")}</label>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {TYPES.map((x) => (
                <option key={x} value={x}>{t(`type_${x}`)}</option>
              ))}
            </select>
          </div>
          <div>
            <label>{t("eventDate")}</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
          </div>
          <button className="btn-primary" type="submit" disabled={busy}>
            {busy ? t("pleaseWait") : t("addBtn")}
          </button>
          {formError && <p className="error">{formError}</p>}
        </form>
      )}

      {loading && <p>{t("loading")}</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && events.length === 0 && <div className="empty">{t("noEvents")}</div>}

      {events.length > 0 && (
        <div className="detail">
          {events.map((ev) => {
            const n = daysLeft(ev.date);
            return (
              <div className="ev" key={ev._id}>
                <span className="badge badge-low">{t(`type_${ev.type}`)}</span>
                <b>{pick(ev.title, lang)}</b>
                <span className="muted">
                  {new Date(ev.date).toLocaleDateString(LOCALES[lang] || "en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                  , {n <= 0 ? t("dueToday") : t("daysLeft", { n })}
                </span>
                {n <= 7 && <span className="soon">{t("closingSoon")}</span>}
              </div>
            );
          })}
        </div>
      )}

      <p className="note">{t("calNote")}</p>
    </div>
  );
}