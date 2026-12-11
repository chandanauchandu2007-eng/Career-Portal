import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { api } from "../api.js";
import { pick } from "../utils.js";

const TYPES = ["exam", "scholarship", "placement"];
const LOCALES = { en: "en-IN", hi: "hi-IN", kn: "kn-IN" };

export default function Alerts() {
  const { t, i18n } = useTranslation();
  const [type, setType] = useState("");
  const [response, setResponse] = useState(null);

  useEffect(() => {
    let ignore = false;
    api(`/api/events${type ? `?type=${type}` : ""}`)
      .then((data) => {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const events = data.map((event) => {
          const date = new Date(event.date);
          const eventDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
          return { ...event, date, daysLeft: Math.ceil((eventDay - today) / 864e5) };
        });
        if (!ignore) setResponse({ type, events, error: "" });
      })
      .catch((err) => {
        if (!ignore) {
          setResponse({ type, events: [], error: err.message });
        }
      });
    return () => {
      ignore = true;
    };
  }, [type]);

  const language = i18n.resolvedLanguage || "en";
  const locale = LOCALES[language] || LOCALES.en;
  const currentResponse = response?.type === type ? response : null;
  const loading = !currentResponse;
  const error = currentResponse?.error || "";
  const events = currentResponse?.events || [];

  return (
    <div className="portal-page">
      <div className="resource-hero"><p>{t("alertsEyebrow")}</p><h1>{t("alertsTitle")}</h1><span>{t("alertsSubtitle")}</span></div>
      <section className="alert-layout">
        <aside>
          <h2>{t("alertsFilter")}</h2>
          <button type="button" aria-pressed={!type} onClick={() => setType("")}>{t("allTypes")}</button>
          {TYPES.map((eventType) => (
            <button
              type="button"
              key={eventType}
              aria-pressed={type === eventType}
              onClick={() => setType(eventType)}
            >
              {t(`type_${eventType}`)}
            </button>
          ))}
        </aside>
        <div className="alert-list" aria-live="polite">
          {loading && <p>{t("loading")}</p>}
          {!loading && error && <p className="error">{error}</p>}
          {!loading && !error && events.length === 0 && <p className="empty">{t("noEvents")}</p>}
          {!loading && !error && events.map((event) => (
            <article className="alert-card" key={event._id}>
              <div className="alert-date">
                <strong>{event.date.toLocaleDateString(locale, { day: "2-digit" })}</strong>
                <span>{event.date.toLocaleDateString(locale, { month: "short" })}</span>
              </div>
              <div>
                <span className="alert-category">{t(`type_${event.type}`)}</span>
                <h2>{pick(event.title, language)}</h2>
                <p>{event.date.toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" })}</p>
              </div>
              <span className="alert-status">
                {event.daysLeft <= 0 ? t("dueToday") : event.daysLeft <= 7 ? t("closingSoon") : t("upcoming")}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
