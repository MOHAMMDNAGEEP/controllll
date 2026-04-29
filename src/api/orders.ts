import { supabase } from "./supabaseClient";

// 📥 جلب كل الطلبات
export const getOrders = async () => {
  const { data, error } = await supabase
    .from("orders")
    .select(`
      id,
      status,
      estimated_price,
      distance_km,
      created_at,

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

  if (error) throw error;
  return data;
};