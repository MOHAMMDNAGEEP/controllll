import { supabase } from "./supabaseClient";

// 📥 جلب كل السائقين + المستندات
export const getDrivers = async () => {
  const { data, error } = await supabase
    .from("driver_profiles")
    .select(`
      id,
      approval_status,
      vehicle_plate,
      rejection_reason,
      created_at,

      users (
        full_name,
        phone
      ),

      vehicle_types (
        name
      ),

      driver_documents (
        id,
        document_type,
        image_url,
        status,
        rejection_reason
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching drivers:", error);
    throw error;
  }

  return data;
};

// ✅ قبول سائق
export const approveDriver = async (id: string) => {
  const { error } = await supabase
    .from("driver_profiles")
    .update({
      approval_status: "approved",
      rejection_reason: null,
    })
    .eq("id", id);

  if (error) throw error;
};

// ❌ رفض سائق
export const rejectDriver = async (id: string, reason: string) => {
  const { error } = await supabase
    .from("driver_profiles")
    .update({
      approval_status: "rejected",
      rejection_reason:
        reason || "تم الرفض بواسطة الإدارة",
    })
    .eq("id", id);

  if (error) throw error;
};

// 🔍 تفاصيل سائق
export const getDriverById = async (id: string) => {
  const { data, error } = await supabase
    .from("driver_profiles")
    .select(`
      *,
      users (*),
      vehicle_types (*),
      driver_documents (*)
    `)
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
};