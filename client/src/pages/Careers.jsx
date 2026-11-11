import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { api } from "../api.js";
import CareerCard from "../components/CareerCard.jsx";

const STREAMS = ["science", "commerce", "arts", "technology", "government"];
const DEMANDS = ["high", "medium", "low"];
const SALARIES = [4, 6, 8];

export default function Careers() {
  const { t } = useTranslation();
  const [params, setParams] = useSearchParams();
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const q = params.get("q") || "";
  const stream = params.get("stream") || "";
  const demand = params.get("demand") || "";
  const minSalary = params.get("minSalary") || "";

  useEffect(() => {
    let ignore = false;
    const query = new URLSearchParams();
    if (q) query.set("q", q);
    if (stream) query.set("stream", stream);
    if (demand) query.set("demand", demand);
    if (minSalary) query.set("minSalary", minSalary);

    setLoading(true);
    setError("");
    api(`/api/careers?${query.toString()}`)
      .then((data) => {
        if (!ignore) setCareers(data);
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
  }, [q, stream, demand, minSalary]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  };

  return (
    <div className="careers-layout">
      <aside className="filters">
        <h3>{t("filters")}</h3>

        <label htmlFor="f-stream">{t("stream")}</label>
        <select id="f-stream" value={stream} onChange={(e) => setFilter("stream", e.target.value)}>
          <option value="">{t("any")}</option>
          {STREAMS.map((s) => (
            <option key={s} value={s}>{t(`stream_${s}`)}</option>
          ))}
        </select>

        <label htmlFor="f-demand">{t("demand")}</label>
        <select id="f-demand" value={demand} onChange={(e) => setFilter("demand", e.target.value)}>
          <option value="">{t("any")}</option>
          {DEMANDS.map((d) => (
            <option key={d} value={d}>{t(`demand_${d}`)}</option>
          ))}
        </select>

        <label htmlFor="f-salary">{t("minSalary")}</label>
        <select id="f-salary" value={minSalary} onChange={(e) => setFilter("minSalary", e.target.value)}>
          <option value="">{t("any")}</option>
          {SALARIES.map((s) => (
            <option key={s} value={s}>{t("minSalaryOption", { value: s })}</option>
          ))}
        </select>

        <button className="clear-btn" onClick={() => setParams({})}>
          {t("clearFilters")}
        </button>
      </aside>

      <section>
        <div className="results-head">
          <h2>{q ? t("resultsFor", { q }) : t("browseCareers")}</h2>
          {!loading && !error && <span>{t("n_found", { n: careers.length })}</span>}
        </div>

        {loading && <p>{t("loading")}</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && careers.length === 0 && (
          <div className="empty">{t("noResults")}</div>
        )}

        <div className="grid">
          {careers.map((c) => (
            <CareerCard key={c._id} career={c} />
          ))}
        </div>
      </section>
    </div>
  );
}