import { supabase } from "./supabaseClient";

// 📥 جلب كل السائقين
export const getDrivers = async () => {
  const { data, error } = await supabase
    .from("driver_profiles")
    .select(`
      id,
      approval_status,
      vehicle_plate,
      users (
        full_name,
        phone
      ),
      vehicle_types (
        name
      )
    `)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
};

// ✅ قبول سائق
export const approveDriver = async (id: string) => {
  const { error } = await supabase
    .from("driver_profiles")
    .update({ approval_status: "approved" })
    .eq("id", id);

  if (error) throw error;
};

// ❌ رفض سائق
export const rejectDriver = async (id: string) => {
  const { error } = await supabase
    .from("driver_profiles")
    .update({
      approval_status: "rejected",
      rejection_reason: "تم الرفض بواسطة الإدارة",
    })
    .eq("id", id);

  if (error) throw error;
};