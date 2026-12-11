// Pick the text for the current language, fall back to English
export const pick = (obj, lang) => (obj && (obj[lang] || obj.en)) || "";

export const pickCareerText = (career, field, lang, t) => {
  const value = career?.[field];
  if (value && typeof value === "object" && value[lang]) return value[lang];

  const englishValue = (value && typeof value === "object" ? value.en : value) || "";
  if (lang === "en") return englishValue;

  return t(`career_${career.slug}_${field}`, { defaultValue: englishValue });
};