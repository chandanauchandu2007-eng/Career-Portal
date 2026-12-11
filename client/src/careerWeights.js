export const AREAS = ["logical", "numerical", "verbal", "creative", "technical"];

export const QUESTIONS = [
  { id: 1, area: "technical", type: "choice" },
  { id: 2, area: "numerical", type: "choice" },
  { id: 3, area: "creative", type: "scenario" },
  { id: 4, area: "verbal", type: "choice" },
  { id: 5, area: "technical", type: "scenario" },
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

const CHOICE_AFFINITIES = {
  1: [["technical", "logical"], ["technical", "numerical"], ["verbal", "logical"], ["creative", "verbal"]],
  2: [["numerical", "logical"], ["numerical", "technical"], ["verbal", "creative"], ["technical", "creative"]],
  3: [["creative", "verbal"], ["creative", "technical"], ["verbal", "logical"], ["technical", "numerical"]],
  4: [["verbal", "creative"], ["logical", "verbal"], ["numerical", "logical"], ["creative", "technical"]],
  5: [["technical", "logical"], ["numerical", "logical"], ["verbal", "creative"], ["verbal", "logical"]],
  6: [["logical"], ["numerical"], ["creative"], ["verbal"]],
  7: null,
  8: [["creative"], ["creative", "verbal"], ["technical", "creative"], ["logical", "verbal"]],
  9: [["verbal", "creative"], ["creative", "verbal"], ["technical", "verbal"], ["verbal", "logical"]],
  10: [["technical", "logical"], ["technical"], ["verbal"], ["creative"]],
  11: [["logical"], ["verbal", "creative"], ["technical", "logical"], ["verbal"]],
  12: [["numerical", "logical"], ["numerical", "verbal"], ["numerical", "logical"], ["numerical", "technical"]],
  13: null,
  14: [["creative"], ["technical", "creative"], ["creative", "verbal"], ["technical", "creative"]],
  15: null,
  16: [["logical"], ["verbal"], ["technical"], ["creative", "technical"]],
  17: [["numerical", "logical"], ["verbal", "logical"], ["creative", "verbal"], ["verbal", "logical"]],
  18: [["verbal", "creative"], ["verbal"], ["creative", "verbal"], ["verbal", "logical"]],
};

// answers = { 1: 4, 2: 5, ... }  (each answer is 1 to 5)  ->  scores 0 to 100 per area
export function scoreAnswers(answers) {
  const sums = {};
  const counts = {};
  QUESTIONS.forEach((q) => {
    if (q.type === "rating") {
      const normalized = (answers[q.id] - 1) / 4;
      sums[q.area] = (sums[q.area] || 0) + normalized * 4;
      counts[q.area] = (counts[q.area] || 0) + 1;
    } else {
      const selected = CHOICE_AFFINITIES[q.id]?.[answers[q.id] - 1] || [q.area];
      selected.forEach((area) => {
        sums[area] = (sums[area] || 0) + (selected.length === 1 ? 4 : 3);
        counts[area] = (counts[area] || 0) + 1;
      });
    }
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