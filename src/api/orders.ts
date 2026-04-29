import { supabase } from "./supabaseClient";

// 📥 جلب كل الطلبات (مع بيانات العميل والسائق)
export const getOrders = async () => {
  const { data, error } = await supabase
    .from("orders")
    .select(`
      id,
      status,
      estimated_price,
      distance_km,
      created_at,
      pickup_location_text,
      dropoff_location_text,
      customer:users!orders_customer_id_fkey (
        full_name,
        phone
      ),
      driver:users!orders_driver_id_fkey (
        full_name,
        phone
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching orders:", error);
    throw error;
  }
  return data;
};

// ❌ إلغاء الطلب بواسطة الأدمن
export const cancelOrder = async (id: string, reason: string = "تم الإلغاء بواسطة الإدارة") => {
  const { error } = await supabase
    .from("orders")
    .update({
      status: "cancelled",
      cancelled_by: "admin",
      cancellation_reason: reason,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) throw error;
};

// 📜 جلب تاريخ حالات الطلب (Timeline)
export const getOrderHistory = async (orderId: string) => {
  const { data, error } = await supabase
    .from("order_status_history")
    .select(`
      status,
      created_at,
      note,
      changed_by
    `)
    .eq("order_id", orderId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Error fetching order history:", error);
    throw error;
  }
  return data;
};

// 🔄 إعادة تعيين سائق جديد (تمهيداً للمرحلة القادمة)
export const reassignDriver = async (orderId: string, driverId: string) => {
  const { error } = await supabase
    .from("orders")
    .update({
      driver_id: driverId,
      status: "accepted", // نعيد الحالة لـ accepted بمجرد تعيين سائق جديد
      accepted_at: new Date().toISOString()
    })
    .eq("id", orderId);

  if (error) throw error;
};