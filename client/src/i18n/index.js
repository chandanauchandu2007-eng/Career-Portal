import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./locales/en.json";
import hi from "./locales/hi.json";
import kn from "./locales/kn.json";
import enCareers from "./locales/en-careers.json";
import hiCareers from "./locales/hi-careers.json";
import knCareers from "./locales/kn-careers.json";
import enTest from "./locales/en-test.json";
import hiTest from "./locales/hi-test.json";
import knTest from "./locales/kn-test.json";
import enCal from "./locales/en-cal.json";
import hiCal from "./locales/hi-cal.json";
import knCal from "./locales/kn-cal.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: { ...en, ...enCareers, ...enTest, ...enCal } },
      hi: { translation: { ...hi, ...hiCareers, ...hiTest, ...hiCal } },
      kn: { translation: { ...kn, ...knCareers, ...knTest, ...knCal } },
    },
    fallbackLng: "en",
    supportedLngs: ["en", "hi", "kn"],
    load: "languageOnly",
    interpolation: { escapeValue: false },
  });

export default i18n;