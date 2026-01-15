import { createClient } from "@supabase/supabase-js";

// const SUPABASE_URL: string = process.env.SUPABASE_URL || "";
// const SUPABASE_KEY: string = process.env.SUPABASE_KEY || "";

export const supabase = createClient(
  "https://jfcrzadxkllmeodzilzb.supabase.co",
  "sb_publishable_wqzbQhbhqUnH3h6hXIzsnA_hrru5nBH"
);
