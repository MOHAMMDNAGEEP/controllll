import { useEffect, useState } from "react";
import {
  Table,
  Button,
  Tag,
  message,
  Tabs,
  Modal,
  Input,
} from "antd";
import {
  getDrivers,
  approveDriver,
  rejectDriver,
} from "../../api/drivers";
import { useNavigate } from "react-router-dom";

export default function DriversList() {
  const [drivers, setDrivers] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("pending");

  const [rejectModal, setRejectModal] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reason, setReason] = useState("");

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

  useEffect(() => {
    const filteredData = drivers.filter(
      (d) => d.approval_status === activeTab
    );
    setFiltered(filteredData);
  }, [drivers, activeTab]);

  const handleApprove = async (id: string) => {
    await approveDriver(id);
    message.success("تم القبول");
    fetchDrivers();
  };

  const openReject = (id: string) => {
    setSelectedId(id);
    setRejectModal(true);
  };

  const handleReject = async () => {
    if (!selectedId) return;

    await rejectDriver(selectedId, reason || "تم الرفض بواسطة الإدارة");
    message.success("تم الرفض");

    setRejectModal(false);
    setReason("");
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
        const s = record.approval_status;
        if (s === "approved") return <Tag color="green">Approved</Tag>;
        if (s === "rejected") return <Tag color="red">Rejected</Tag>;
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
            disabled={record.approval_status !== "pending"}
            onClick={() => handleApprove(record.id)}
            style={{ marginLeft: 8 }}
          >
            قبول
          </Button>

          <Button
            danger
            disabled={record.approval_status !== "pending"}
            onClick={() => openReject(record.id)}
            style={{ marginLeft: 8 }}
          >
            رفض
          </Button>
        </>
      ),
    },
  ];

  return (
    <>
      <Tabs
        defaultActiveKey="pending"
        onChange={(key) => setActiveTab(key)}
        items={[
          { key: "pending", label: "Pending" },
          { key: "approved", label: "Approved" },
          { key: "rejected", label: "Rejected" },
        ]}
      />

      <Table dataSource={filtered} columns={columns} rowKey="id" />

      <Modal
        title="سبب الرفض"
        open={rejectModal}
        onOk={handleReject}
        onCancel={() => setRejectModal(false)}
      >
        <Input.TextArea
          placeholder="اكتب سبب الرفض..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </Modal>
    </>
  );
}