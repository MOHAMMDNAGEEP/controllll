import { useEffect, useState } from "react";
import { Table, Button, Tag, message } from "antd";
import { getDrivers, approveDriver, rejectDriver } from "../../api/drivers";
import { useNavigate } from "react-router-dom";

export default function DriversList() {
  const [drivers, setDrivers] = useState<any[]>([]);
  const navigate = useNavigate();

  const fetchDrivers = async () => {
    try {
      const data = await getDrivers();
      setDrivers(data || []);
    } catch {
      message.error("فشل تحميل السائقين");
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const handleApprove = async (id: string) => {
    await approveDriver(id);
    message.success("تم القبول");
    fetchDrivers();
  };

  const handleReject = async (id: string) => {
    await rejectDriver(id);
    message.success("تم الرفض");
    fetchDrivers();
  };

  const columns = [
    {
      title: "الاسم",
      render: (_: any, record: any) => record.users?.full_name,
    },
    {
      title: "الهاتف",
      render: (_: any, record: any) => record.users?.phone,
    },
    {
      title: "المركبة",
      render: (_: any, record: any) => record.vehicle_types?.name,
    },
    {
      title: "الحالة",
      render: (_: any, record: any) => {
        const status = record.approval_status;

        if (status === "approved") return <Tag color="green">Approved</Tag>;
        if (status === "rejected") return <Tag color="red">Rejected</Tag>;
        return <Tag color="orange">Pending</Tag>;
      },
    },
    {
      title: "إجراءات",
      render: (_: any, record: any) => (
        <>
          <Button onClick={() => navigate(`/drivers/${record.id}`)}>
            عرض
          </Button>

          <Button
            type="primary"
            onClick={() => handleApprove(record.id)}
            style={{ marginLeft: 8 }}
          >
            قبول
          </Button>

          <Button
            danger
            onClick={() => handleReject(record.id)}
            style={{ marginLeft: 8 }}
          >
            رفض
          </Button>
        </>
      ),
    },
  ];

  return <Table dataSource={drivers} columns={columns} rowKey="id" />;
}