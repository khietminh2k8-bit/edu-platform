const SUPABASE_URL = "https://kafwxvpheoyfzelsxmrw.supabase.co";
const SUPABASE_KEY = "sb_publishable_04LUs1FQuryCs7KdVfvYZg_oVIAoy-L";

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_KEY);

// Biến ký tự đặc biệt thành chữ thường để không bị hiểu là mã HTML
function thoatHtml(chuoi) {
  return String(chuoi ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Chỉ cho phép link bắt đầu bằng http:// hoặc https://
function linkAnToan(link) {
  const l = String(link ?? "").trim();
  if (l.startsWith("https://") || l.startsWith("http://")) {
    return l;
  }
  return "#";
}