const SUPABASE_URL = 'https://gmviefgoqtxmnkrhymrq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_iuQuvHHboUjNvJp8q66XdA_jq5ZX4Pa';

// Initialize Supabase Client (loaded via CDN in HTML)
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);