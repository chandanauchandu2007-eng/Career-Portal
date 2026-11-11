// Pick the text for the current language, fall back to English
export const pick = (obj, lang) => (obj && (obj[lang] || obj.en)) || "";