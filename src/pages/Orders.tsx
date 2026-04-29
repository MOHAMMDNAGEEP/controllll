import { useEffect, useState } from "react";
import { Table, Tag, Tabs, Button, message } from "antd";
import { getOrders, cancelOrder } from "../api/orders";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [tab, setTab] = useState("pending");

  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data || []);
    } catch {
      message.error("فشل تحميل الطلبات");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    setFiltered(orders.filter((o) => o.status === tab));
  }, [orders, tab]);

  const handleCancel = async (id: string) => {
    await cancelOrder(id);
    message.success("تم إلغاء الطلب");
    fetchOrders();
  };

  const statusTag = (s: string) => {
    const map: any = {
      pending: "orange",
      accepted: "blue",
      started: "purple",
      completed: "green",
      cancelled: "red",
    };
    return <Tag color={map[s] || "default"}>{s}</Tag>;
  };

  const columns = [
    {
      title: "العميل",
      render: (_: any, r: any) => r.customer?.full_name,
    },
    {
      title: "السائق",
      render: (_: any, r: any) => r.driver?.full_name || "غير معين",
    },
    {
      title: "الحالة",
      render: (_: any, r: any) => statusTag(r.status),
    },
    {
      title: "السعر",
      dataIndex: "estimated_price",
    },
    {
      title: "المسافة",
      dataIndex: "distance_km",
    },
    {
      title: "إجراءات",
      render: (_: any, r: any) => (
        <>
          <Button onClick={() => navigate(`/orders/${r.id}`)}>
            عرض
          </Button>

          <Button
            danger
            disabled={r.status === "completed" || r.status === "cancelled"}
            onClick={() => handleCancel(r.id)}
            style={{ marginLeft: 8 }}
          >
            إلغاء
          </Button>
        </>
      ),
    },
  ];

  return (
    <>
      <Tabs
        defaultActiveKey="pending"
        onChange={(k) => setTab(k)}
        items={[
          { key: "pending", label: "Pending" },
          { key: "accepted", label: "Accepted" },
          { key: "started", label: "Started" },
          { key: "completed", label: "Completed" },
          { key: "cancelled", label: "Cancelled" },
        ]}
      />

      <Table dataSource={filtered} columns={columns} rowKey="id" />
    </>
  );
}