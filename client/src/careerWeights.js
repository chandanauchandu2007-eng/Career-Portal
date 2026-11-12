export const AREAS = ["logical", "numerical", "verbal", "creative", "technical"];

export const QUESTIONS = [
  { id: 1, area: "logical" },
  { id: 2, area: "logical" },
  { id: 3, area: "numerical" },
  { id: 4, area: "numerical" },
  { id: 5, area: "verbal" },
  { id: 6, area: "verbal" },
  { id: 7, area: "creative" },
  { id: 8, area: "creative" },
  { id: 9, area: "technical" },
  { id: 10, area: "technical" },
];

// How important each area is for each career (simple prototype rules)
export const CAREER_WEIGHTS = {
  "software-engineer": { logical: 3, technical: 3, numerical: 2, creative: 1, verbal: 1 },
  "doctor": { logical: 2, verbal: 2, numerical: 1, technical: 1 },
  "chartered-accountant": { numerical: 4, logical: 2, verbal: 1, technical: 1 },
  "data-scientist": { numerical: 3, logical: 3, technical: 3, creative: 1, verbal: 1 },
  "civil-services-officer": { verbal: 4, logical: 2, numerical: 1, creative: 1 },
  "school-teacher": { verbal: 4, creative: 2, logical: 1, numerical: 1 },
  "graphic-designer": { creative: 4, technical: 2, verbal: 1, logical: 1 },
  "mechanical-engineer": { technical: 4, numerical: 2, logical: 2, creative: 1 },
};

// answers = { 1: 4, 2: 5, ... }  (each answer is 1 to 5)  ->  scores 0 to 100 per area
export function scoreAnswers(answers) {
  const sums = {};
  const counts = {};
  QUESTIONS.forEach((q) => {
    sums[q.area] = (sums[q.area] || 0) + (answers[q.id] - 1);
    counts[q.area] = (counts[q.area] || 0) + 1;
  });
  const scores = {};
  AREAS.forEach((a) => {
    scores[a] = Math.round((sums[a] / (counts[a] * 4)) * 100);
  });
  return scores;
}

// Rank careers by how well they fit the scores, return the top 3
export function rankCareers(careers, scores) {
  return careers
    .map((career) => {
      const w = CAREER_WEIGHTS[career.slug];
      if (!w) return null;
      const total = Object.values(w).reduce((a, b) => a + b, 0);
      const match = Math.round(
        AREAS.reduce((sum, a) => sum + (w[a] || 0) * scores[a], 0) / total
      );
      const topAreas = AREAS.filter((a) => (w[a] || 0) > 0)
        .sort((a, b) => w[b] * scores[b] - w[a] * scores[a])
        .slice(0, 2);
      return { career, match, topAreas };
    })
    .filter(Boolean)
    .sort((a, b) => b.match - a.match)
    .slice(0, 3);
}