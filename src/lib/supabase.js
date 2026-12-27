import { createClient } from "@supabase/supabase-js";

const DEFAULT_SUPABASE_URL = "https://qlzbxlpbtczxizuljzlj.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY = "sb_publishable_vFrwQaolOwxsi5RUAWq7Ew_BL4IiSKd";

function cleanEnvValue(value) {
  if (typeof value !== "string") return "";
  return value.trim().replace(/^["']|["']$/g, "").trim();
}

const rawUrl = cleanEnvValue(import.meta.env.VITE_SUPABASE_URL);
const rawKey = cleanEnvValue(import.meta.env.VITE_SUPABASE_ANON_KEY);

const supabaseUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : DEFAULT_SUPABASE_URL;
const supabaseAnonKey = rawKey || DEFAULT_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
