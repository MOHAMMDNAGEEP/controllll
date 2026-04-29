import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../api/supabaseClient";
import { Card, message } from "antd";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState<any>(null);

  const fetchOrder = async () => {
    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        customer:users!orders_customer_id_fkey (*),
        driver:users!orders_driver_id_fkey (*)
      `)
      .eq("id", id)
      .single();

    if (error) {
      message.error("فشل تحميل الطلب");
      return;
    }

    setOrder(data);
  };

  useEffect(() => {
    fetchOrder();
  }, []);

  if (!order) return <p>Loading...</p>;

  return (
    <div>
      <Card title="تفاصيل الطلب">
        <p>الحالة: {order.status}</p>
        <p>السعر: {order.estimated_price}</p>
        <p>المسافة: {order.distance_km}</p>

        <p>من: {order.pickup_location_text}</p>
        <p>إلى: {order.dropoff_location_text}</p>

        <p>العميل: {order.customer?.full_name}</p>
        <p>السائق: {order.driver?.full_name || "غير معين"}</p>
      </Card>
    </div>
  );
}