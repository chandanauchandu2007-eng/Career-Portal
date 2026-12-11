import { getSupabaseClient } from "../db.js";

const toTestResult = (row) => ({
  _id: row.id,
  user: row.user_id,
  scores: row.scores,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const create = async (userId, scores) => {
  const { data, error } = await getSupabaseClient()
    .from("test_results")
    .insert({ user_id: userId, scores })
    .select("*")
    .single();
  if (error) throw error;
  return toTestResult(data);
};

const findLatestByUser = async (userId) => {
  const { data, error } = await getSupabaseClient()
    .from("test_results")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data ? toTestResult(data) : null;
};

export default { create, findLatestByUser };