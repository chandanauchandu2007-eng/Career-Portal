import { getSupabaseClient } from "../db.js";

const toEvent = (row) => ({
  _id: row.id,
  title: row.title,
  type: row.type,
  date: row.date,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const findUpcoming = async (startDate, type) => {
  let query = getSupabaseClient()
    .from("events")
    .select("*")
    .gte("date", startDate.toISOString())
    .order("date", { ascending: true });

  if (type) query = query.eq("type", type);

  const { data, error } = await query;
  if (error) throw error;
  if (data.length > 0) return data.map(toEvent);

  const day = (n) => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + n);
    return date.toISOString();
  };
  const defaults = [
    { id: "demo-exam-1", title: { en: "NEET UG registration", hi: "NEET UG पंजीकरण", kn: "NEET UG ನೋಂದಣಿ" }, type: "exam", date: day(3) },
    { id: "demo-scholarship-1", title: { en: "Post-matric scholarship application", hi: "पोस्ट-मैट्रिक छात्रवृत्ति आवेदन", kn: "ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ" }, type: "scholarship", date: day(6) },
    { id: "demo-placement-1", title: { en: "Campus placement drive: IT services", hi: "कैंपस प्लेसमेंट ड्राइव: आईटी सेवाएं", kn: "ಕ್ಯಾಂಪಸ್ ಪ್ಲೇಸ್‌ಮೆಂಟ್ ಡ್ರೈವ್: ಐಟಿ ಸೇವೆಗಳು" }, type: "placement", date: day(20) },
  ];
  return (type ? defaults.filter((event) => event.type === type) : defaults).map((row) => toEvent(row));
};

const create = async (event) => {
  const { data, error } = await getSupabaseClient()
    .from("events")
    .insert({
      title: { en: event.title },
      type: event.type,
      date: event.date.toISOString(),
    })
    .select("*")
    .single();
  if (error) throw error;
  return toEvent(data);
};

const removeAll = async () => {
  const { error } = await getSupabaseClient()
    .from("events")
    .delete()
    .not("id", "is", null);
  if (error) throw error;
};

const insertMany = async (events) => {
  const rows = events.map((event) => ({
    title: event.title,
    type: event.type,
    date: event.date.toISOString(),
  }));
  const { data, error } = await getSupabaseClient()
    .from("events")
    .insert(rows)
    .select("id");
  if (error) throw error;
  return data;
};

export default { findUpcoming, create, removeAll, insertMany };
