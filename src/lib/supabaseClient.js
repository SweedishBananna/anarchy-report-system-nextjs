// src/lib/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://oqdkrzarpntmwlavfzaf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xZGtyemFycG50bXdsYXZmemFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwMDU5MDYsImV4cCI6MjA3MDU4MTkwNn0.8dE5FHwRm7QjR777OKHn-d3lBENkcTrEzJRQZJ5_KQg";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
