import { getSupabaseClient } from "../db.js";

const toCareer = (row) => ({
  _id: row.id,
  slug: row.slug,
  title: row.title,
  summary: row.summary,
  stream: row.stream,
  avgSalaryLPA: row.avg_salary_lpa,
  demand: row.demand,
  duration: row.duration,
  skills: row.skills,
  exams: row.exams,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const search = async (filter) => {
  let query = getSupabaseClient().from("careers").select("*");
  if (filter.stream) query = query.eq("stream", filter.stream);
  if (filter.demand) query = query.eq("demand", filter.demand);
  if (filter.minSalary) query = query.gte("avg_salary_lpa", Number(filter.minSalary));

  const { data, error } = await query;
  if (error) throw error;

  const searchTerm = filter.query.toLowerCase();
  return data
    .map(toCareer)
    .filter((career) => !searchTerm || [
      career.title?.en,
      career.title?.hi,
      career.title?.kn,
      career.summary?.en,
      career.summary?.hi,
      career.summary?.kn,
      ...(career.skills || []),
    ].some((value) => String(value || "").toLowerCase().includes(searchTerm)))
    .sort((a, b) => (a.title?.en || "").localeCompare(b.title?.en || ""));
};

const findBySlug = async (slug) => {
  const { data, error } = await getSupabaseClient()
    .from("careers")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data ? toCareer(data) : null;
};

export default { search, findBySlug };