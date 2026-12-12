const SUPABASE_URL = "https://kafwxvpheoyfzelsxmrw.supabase.co";
const SUPABASE_KEY = "sb_publishable_04LUs1FQuryCs7KdVfvYZg_oVIAoy-L";

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_KEY);