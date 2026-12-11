import dotenv from "dotenv";
import { getSupabaseClient } from "./db.js";

dotenv.config();

const careers = [
  {
    slug: "software-engineer",
    title: { en: "Software Engineer", hi: "सॉफ्टवेयर इंजीनियर", kn: "ಸಾಫ್ಟ್‌ವೇರ್ ಇಂಜಿನಿಯರ್" },
    summary: {
      en: "Design, build and test software, apps and websites.",
      hi: "सॉफ्टवेयर, ऐप और वेबसाइट डिज़ाइन, निर्माण और परीक्षण करना।",
      kn: "ಸಾಫ್ಟ್‌ವೇರ್, ಆ್ಯಪ್ ಮತ್ತು ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ವಿನ್ಯಾಸ ಮಾಡಿ, ನಿರ್ಮಿಸಿ ಮತ್ತು ಪರೀಕ್ಷಿಸುವುದು.",
    },
    stream: "technology", avgSalaryLPA: 6, demand: "high", duration: "4 years",
    skills: ["Programming", "Problem solving", "Teamwork"], exams: ["JEE Main", "KCET"],
  },
  {
    slug: "doctor",
    title: { en: "Doctor (MBBS)", hi: "डॉक्टर (MBBS)", kn: "ವೈದ್ಯರು (MBBS)" },
    summary: {
      en: "Diagnose and treat patients after completing medical school.",
      hi: "मेडिकल की पढ़ाई के बाद मरीजों की जांच और इलाज करना।",
      kn: "ವೈದ್ಯಕೀಯ ಶಿಕ್ಷಣದ ನಂತರ ರೋಗಿಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ ಚಿಕಿತ್ಸೆ ನೀಡುವುದು.",
    },
    stream: "science", avgSalaryLPA: 7, demand: "high", duration: "5.5 years",
    skills: ["Biology", "Empathy", "Decision making"], exams: ["NEET"],
  },
  {
    slug: "chartered-accountant",
    title: { en: "Chartered Accountant", hi: "चार्टर्ड अकाउंटेंट", kn: "ಚಾರ್ಟರ್ಡ್ ಅಕೌಂಟೆಂಟ್" },
    summary: {
      en: "Handle accounting, auditing, taxation and financial advice.",
      hi: "लेखा, ऑडिट, कर और वित्तीय सलाह का काम संभालना।",
      kn: "ಲೆಕ್ಕಪತ್ರ, ಲೆಕ್ಕಪರಿಶೋಧನೆ, ತೆರಿಗೆ ಮತ್ತು ಹಣಕಾಸು ಸಲಹೆ ನೀಡುವುದು.",
    },
    stream: "commerce", avgSalaryLPA: 8, demand: "high", duration: "4 to 5 years",
    skills: ["Accounting", "Taxation", "Attention to detail"], exams: ["CA Foundation"],
  },
  {
    slug: "data-scientist",
    title: { en: "Data Scientist", hi: "डेटा साइंटिस्ट", kn: "ಡೇಟಾ ಸೈಂಟಿಸ್ಟ್" },
    summary: {
      en: "Use data and machine learning to find patterns and solve problems.",
      hi: "डेटा और मशीन लर्निंग से पैटर्न खोजना और समस्याएं हल करना।",
      kn: "ಡೇಟಾ ಮತ್ತು ಮೆಷಿನ್ ಲರ್ನಿಂಗ್ ಬಳಸಿ ಮಾದರಿಗಳನ್ನು ಕಂಡುಹಿಡಿದು ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಹರಿಸುವುದು.",
    },
    stream: "technology", avgSalaryLPA: 9, demand: "high", duration: "4 years",
    skills: ["Python", "Statistics", "Machine learning"], exams: ["JEE Main", "GATE"],
  },
  {
    slug: "civil-services-officer",
    title: { en: "Civil Services Officer", hi: "सिविल सेवा अधिकारी", kn: "ನಾಗರಿಕ ಸೇವಾ ಅಧಿಕಾರಿ" },
    summary: {
      en: "Serve in government administration through the UPSC civil services exam.",
      hi: "UPSC सिविल सेवा परीक्षा के माध्यम से सरकारी प्रशासन में सेवा करना।",
      kn: "UPSC ನಾಗರಿಕ ಸೇವಾ ಪರೀಕ್ಷೆಯ ಮೂಲಕ ಸರ್ಕಾರಿ ಆಡಳಿತದಲ್ಲಿ ಸೇವೆ ಸಲ್ಲಿಸುವುದು.",
    },
    stream: "government", avgSalaryLPA: 9, demand: "medium", duration: "3 years + preparation",
    skills: ["General knowledge", "Leadership", "Writing"], exams: ["UPSC CSE"],
  },
  {
    slug: "school-teacher",
    title: { en: "School Teacher", hi: "स्कूल शिक्षक", kn: "ಶಾಲಾ ಶಿಕ್ಷಕ" },
    summary: {
      en: "Teach students in schools and shape their learning.",
      hi: "स्कूलों में विद्यार्थियों को पढ़ाना और उनकी सीख को दिशा देना।",
      kn: "ಶಾಲೆಗಳಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕಲಿಸಿ ಅವರ ಕಲಿಕೆಗೆ ದಿಕ್ಕು ತೋರಿಸುವುದು.",
    },
    stream: "arts", avgSalaryLPA: 3.5, demand: "medium", duration: "2 years (B.Ed)",
    skills: ["Communication", "Patience", "Subject knowledge"], exams: ["CTET", "TET"],
  },
  {
    slug: "graphic-designer",
    title: { en: "Graphic Designer", hi: "ग्राफिक डिज़ाइनर", kn: "ಗ್ರಾಫಿಕ್ ಡಿಸೈನರ್" },
    summary: {
      en: "Create visual designs for brands, apps, print and social media.",
      hi: "ब्रांड, ऐप, प्रिंट और सोशल मीडिया के लिए विज़ुअल डिज़ाइन बनाना।",
      kn: "ಬ್ರ್ಯಾಂಡ್, ಆ್ಯಪ್, ಮುದ್ರಣ ಮತ್ತು ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮಕ್ಕಾಗಿ ದೃಶ್ಯ ವಿನ್ಯಾಸ ರಚಿಸುವುದು.",
    },
    stream: "arts", avgSalaryLPA: 4, demand: "medium", duration: "3 to 4 years",
    skills: ["Creativity", "Design tools", "Typography"], exams: ["NID DAT", "UCEED"],
  },
  {
    slug: "mechanical-engineer",
    title: { en: "Mechanical Engineer", hi: "मैकेनिकल इंजीनियर", kn: "ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರ್" },
    summary: {
      en: "Design and maintain machines, engines and manufacturing systems.",
      hi: "मशीनें, इंजन और निर्माण प्रणालियां डिज़ाइन करना और उनका रखरखाव करना।",
      kn: "ಯಂತ್ರಗಳು, ಎಂಜಿನ್‌ಗಳು ಮತ್ತು ತಯಾರಿಕಾ ವ್ಯವಸ್ಥೆಗಳನ್ನು ವಿನ್ಯಾಸ ಮಾಡಿ ನಿರ್ವಹಿಸುವುದು.",
    },
    stream: "science", avgSalaryLPA: 4.5, demand: "medium", duration: "4 years",
    skills: ["Mathematics", "CAD", "Problem solving"], exams: ["JEE Main", "KCET"],
  },
];

const rows = careers.map((career) => ({
  slug: career.slug,
  title: career.title,
  summary: career.summary,
  stream: career.stream,
  avg_salary_lpa: career.avgSalaryLPA,
  demand: career.demand,
  duration: career.duration,
  skills: career.skills,
  exams: career.exams,
}));

const { error } = await getSupabaseClient()
  .from("careers")
  .upsert(rows, { onConflict: "slug" });

if (error) {
  console.error("Failed to seed careers:", error.message);
  process.exitCode = 1;
} else {
  console.log(`Seeded ${careers.length} careers`);
}