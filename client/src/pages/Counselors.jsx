import { useState } from "react";
import { useTranslation } from "react-i18next";
const COUNSELORS = [
  { name: "Dr. Meera Rao", specializationKey: "specializationScience", experience: "12", initials: "MR", availableKey: "availableToday" },
  { name: "Arjun Menon", specializationKey: "specializationTechnology", experience: "9", initials: "AM", availableKey: "availableTomorrow" },
  { name: "Priya Shah", specializationKey: "specializationCommerce", experience: "11", initials: "PS", availableKey: "availableFriday" },
];

export default function Counselors() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState(null);
  const [sent, setSent] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [messages, setMessages] = useState([]);

  return (
    <div className="portal-page">
      <div className="resource-hero"><p>{t("counselorEyebrow")}</p><h1>{t("counselorTitle")}</h1><span>{t("counselorSubtitle")}</span></div>
      <section className="counselor-grid">
        {COUNSELORS.map((person) => (
          <article className="counselor-card" key={person.name}>
            <div className="counselor-avatar">{person.initials}</div>
            <span className="verified">✓ {t("verified")}</span>
            <h2>{person.name}</h2><p>{t(person.specializationKey)}</p>
            <div className="counselor-meta"><span>{person.experience} {t("experience")}</span><span>{t(person.availableKey)}</span></div>
            <button onClick={() => { setSelected(person); setSent(false); setChatOpen(false); }}>{t("requestSession")}</button>
          </article>
        ))}
      </section>
      {selected && (
        <div className="session-modal" role="dialog" aria-modal="true">
          <button className="modal-close" onClick={() => setSelected(null)} aria-label={t("close")}>×</button>
          {sent ? (
            <div className="session-success">
              <span>✓</span>
              <h2>{t("sessionRequestSent")}</h2>
              <p>{selected.name} {t("confirmTime")}</p>
              <button type="button" onClick={() => setChatOpen(true)}>{t("startDemoChat")}</button>
            </div>
          ) : (
            <>
              <p>{t("counselorSession")}</p>
              <h2>{selected.name}</h2>
              <label>{t("learningGoal")}<textarea placeholder={t("learningGoalPlaceholder")} /></label>
              <button onClick={() => setSent(true)}>{t("sendRequest")}</button>
            </>
          )}
          {chatOpen && (
            <div className="counselor-chat">
              <h3>{t("chatWith")} {selected.name}</h3>
              <div className="chat-messages" aria-live="polite">
                {messages.map((message, index) => (
                  <div className={`chat-message ${message.from}`} key={`${message.text}-${index}`}>{message.text}</div>
                ))}
              </div>
              <form onSubmit={(event) => {
                event.preventDefault();
                const text = chatMessage.trim();
                if (!text) return;
                setMessages((previous) => [
                  ...previous,
                  { from: "student", text },
                  { from: "counselor", text: t("counselorChatReply") },
                ]);
                setChatMessage("");
              }}>
                <input value={chatMessage} onChange={(event) => setChatMessage(event.target.value)} placeholder={t("typeMessage")} />
                <button type="submit">{t("send")}</button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
