import { getSupabaseClient } from "../db.js";

const toUser = (row) => ({
  _id: row.id,
  id: row.id,
  name: row.name,
  email: row.email,
  password: row.password_hash,
  role: row.role,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const findByEmail = async (email) => {
  const { data, error } = await getSupabaseClient()
    .from("users")
    .select("*")
    .eq("email", email)
    .maybeSingle();
  if (error) throw error;
  return data ? toUser(data) : null;
};

const findById = async (id) => {
  const { data, error } = await getSupabaseClient()
    .from("users")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? toUser(data) : null;
};

const create = async (user) => {
  const { data, error } = await getSupabaseClient()
    .from("users")
    .insert({
      name: user.name,
      email: user.email,
      password_hash: user.password,
      role: user.role,
    })
    .select("*")
    .single();
  if (error) throw error;
  return toUser(data);
};

const setResetToken = async (id, tokenHash, expiresAt) => {
  const { error } = await getSupabaseClient()
    .from("users")
    .update({
      reset_token_hash: tokenHash,
      reset_token_expires_at: expiresAt,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) throw error;
};

const findByResetToken = async (tokenHash) => {
  const { data, error } = await getSupabaseClient()
    .from("users")
    .select("*")
    .eq("reset_token_hash", tokenHash)
    .gt("reset_token_expires_at", new Date().toISOString())
    .maybeSingle();
  if (error) throw error;
  return data ? toUser(data) : null;
};

const updatePassword = async (id, passwordHash) => {
  const { error } = await getSupabaseClient()
    .from("users")
    .update({
      password_hash: passwordHash,
      reset_token_hash: null,
      reset_token_expires_at: null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) throw error;
};

export default { findByEmail, findById, create, setResetToken, findByResetToken, updatePassword };