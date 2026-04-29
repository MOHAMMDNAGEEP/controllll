import { supabase } from "./supabaseClient";

// 📥 جلب كل السائقين مع بيانات اليوزر ونوع المركبة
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
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching drivers:", error);
    throw error;
  }
  return data;
};

// ✅ قبول سائق (تحديث الحالة فقط)
export const approveDriver = async (id: string) => {
  const { error } = await supabase
    .from("driver_profiles")
    .update({ 
      approval_status: "approved",
      rejection_reason: null // نصفر سبب الرفض لو كان موجود سابقاً
    })
    .eq("id", id);

  if (error) throw error;
};

// ❌ رفض سائق (تحديث الحالة مع ذكر السبب)
export const rejectDriver = async (id: string, reason: string) => {
  const { error } = await supabase
    .from("driver_profiles")
    .update({
      approval_status: "rejected",
      rejection_reason: reason || "تم الرفض بواسطة الإدارة لمخالفة الشروط",
    })
    .eq("id", id);

  if (error) throw error;
};

// 🔍 جلب بيانات سائق واحد (لو احتجنا صفحة التفاصيل)
export const getDriverById = async (id: string) => {
  const { data, error } = await supabase
    .from("driver_profiles")
    .select(`
      *,
      users (*),
      vehicle_types (*)
    `)
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
};