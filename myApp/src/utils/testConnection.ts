import { supabase } from "../services/supabase";

export const testSupabaseConnection = async () => {
  try {
    const { data, error } = await supabase.from("users").select("*").limit(1);

    if (error) {
      console.error("❌ Lỗi kết nối Supabase:", error.message);
      return false;
    }

    console.log("✅ Kết nối Supabase OK:", data);
    return true;
  } catch (err) {
    console.error("❌ Không thể kết nối Supabase:", err);
    return false;
  }
};
