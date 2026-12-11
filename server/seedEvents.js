import dotenv from "dotenv";
import Event from "./models/Event.js";

dotenv.config();

// A date n days from today, so the events always look upcoming
const day = (n) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d;
};

const events = [
  { type: "exam", date: day(3), title: { en: "NEET UG registration", hi: "NEET UG पंजीकरण", kn: "NEET UG ನೋಂದಣಿ" } },
  { type: "scholarship", date: day(6), title: { en: "Post-matric scholarship application", hi: "पोस्ट-मैट्रिक छात्रवृत्ति आवेदन", kn: "ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ" } },
  { type: "exam", date: day(9), title: { en: "KCET application", hi: "KCET आवेदन", kn: "KCET ಅರ್ಜಿ" } },
  { type: "placement", date: day(20), title: { en: "Campus placement drive: IT services", hi: "कैंपस प्लेसमेंट ड्राइव: आईटी सेवाएं", kn: "ಕ್ಯಾಂಪಸ್ ಪ್ಲೇಸ್‌ಮೆಂಟ್ ಡ್ರೈವ್: ಐಟಿ ಸೇವೆಗಳು" } },
  { type: "exam", date: day(35), title: { en: "CA Foundation exam", hi: "सीए फाउंडेशन परीक्षा", kn: "ಸಿಎ ಫೌಂಡೇಶನ್ ಪರೀಕ್ಷೆ" } },
  { type: "scholarship", date: day(60), title: { en: "Merit scholarship", hi: "मेरिट छात्रवृत्ति", kn: "ಮೆರಿಟ್ ವಿದ್ಯಾರ್ಥಿವೇತನ" } },
];

try {
  await Event.removeAll();
  await Event.insertMany(events);
  console.log(`Seeded ${events.length} events`);
} catch (err) {
  console.error("Failed to seed events:", err.message);
  process.exitCode = 1;
}