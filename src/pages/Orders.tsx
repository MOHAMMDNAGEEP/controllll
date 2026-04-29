import { useEffect, useState } from "react";
import { Table, Tag, message } from "antd";
import { getOrders } from "../api/orders";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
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

  const getStatusTag = (status: string) => {
    switch (status) {
      case "pending":
        return <Tag color="orange">Pending</Tag>;
      case "accepted":
        return <Tag color="blue">Accepted</Tag>;
      case "started":
        return <Tag color="purple">Started</Tag>;
      case "completed":
        return <Tag color="green">Completed</Tag>;
      case "cancelled":
        return <Tag color="red">Cancelled</Tag>;
      default:
        return <Tag>{status}</Tag>;
    }
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "العميل",
      render: (_: any, record: any) =>
        record.customer?.full_name || "-",
    },
    {
      title: "السائق",
      render: (_: any, record: any) =>
        record.driver?.full_name || "غير معين",
    },
    {
      title: "الحالة",
      render: (_: any, record: any) =>
        getStatusTag(record.status),
    },
    {
      title: "السعر",
      dataIndex: "estimated_price",
    },
    {
      title: "المسافة (كم)",
      dataIndex: "distance_km",
    },
    {
      title: "التاريخ",
      dataIndex: "created_at",
    },
    {
      title: "عرض",
      render: (_: any, record: any) => (
        <a onClick={() => navigate(`/orders/${record.id}`)}>
          تفاصيل
        </a>
      ),
    },
  ];

  return <Table dataSource={orders} columns={columns} rowKey="id" />;
}