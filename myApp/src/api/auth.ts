import { supabase } from "../services/supabase";
import { User } from "../types/user";

// Đăng ký user mới
export const signUp = async (username: string, password: string): Promise<User> => {
  const { data, error } = await supabase
    .from("users")
    .insert([{ username, password }])
    .select()
    .single();

  if (error) throw error;
  if (!data) throw new Error("Đăng ký thất bại");

  return data as User;
};

// Đăng nhập user
export const signIn = async (username: string, password: string): Promise<User> => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("username", username)
    .eq("password", password)
    .maybeSingle(); // ✅ khác .single(), nếu không có user thì data = null

  if (error) throw error;
  if (!data) throw new Error("Sai tên đăng nhập hoặc mật khẩu"); // ✅ thêm kiểm tra

  return data as User;
};
