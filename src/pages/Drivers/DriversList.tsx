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

  // 🔥 التعديل المهم (حل under_review)
  useEffect(() => {
    const filteredData = drivers.filter((d) => {
      if (activeTab === "pending") {
        return (
          d.approval_status === "pending" ||
          d.approval_status === "under_review"
        );
      }

      return d.approval_status === activeTab;
    });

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

    await rejectDriver(selectedId, reason);
    message.success("تم الرفض");

    setRejectModal(false);
    setReason("");
    fetchDrivers();
  };

  const columns = [
    {
      title: "الاسم",
      render: (_: any, record: any) =>
        record.users?.full_name,
    },
    {
      title: "الهاتف",
      render: (_: any, record: any) =>
        record.users?.phone,
    },
    {
      title: "المركبة",
      render: (_: any, record: any) =>
        record.vehicle_types?.name,
    },

    // 🔥 عرض المستندات
    {
      title: "المستندات",
      render: (_: any, record: any) => {
        if (!record.driver_documents?.length)
          return "لا يوجد";

        return record.driver_documents.map((doc: any) => (
          <div key={doc.id}>
            <a href={doc.image_url} target="_blank">
              {doc.document_type}
            </a>
          </div>
        ));
      },
    },

    // 🔥 تحسين الحالة
    {
      title: "الحالة",
      render: (_: any, record: any) => {
        const s = record.approval_status;

        if (s === "approved")
          return <Tag color="green">Approved</Tag>;

        if (s === "rejected")
          return <Tag color="red">Rejected</Tag>;

        if (s === "under_review")
          return <Tag color="blue">Under Review</Tag>;

        return <Tag color="orange">Pending</Tag>;
      },
    },

    {
      title: "إجراءات",
      render: (_: any, record: any) => (
        <>
          <Button
            onClick={() =>
              navigate(`/drivers/${record.id}`)
            }
          >
            عرض
          </Button>

          <Button
            type="primary"
            disabled={
              record.approval_status !== "pending" &&
              record.approval_status !== "under_review"
            }
            onClick={() => handleApprove(record.id)}
            style={{ marginLeft: 8 }}
          >
            قبول
          </Button>

          <Button
            danger
            disabled={
              record.approval_status !== "pending" &&
              record.approval_status !== "under_review"
            }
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
          {
            key: "pending",
            label: "Pending / Under Review",
          },
          { key: "approved", label: "Approved" },
          { key: "rejected", label: "Rejected" },
        ]}
      />

      <Table
        dataSource={filtered}
        columns={columns}
        rowKey="id"
      />

      <Modal
        title="سبب الرفض"
        open={rejectModal}
        onOk={handleReject}
        onCancel={() => setRejectModal(false)}
      >
        <Input.TextArea
          value={reason}
          onChange={(e) =>
            setReason(e.target.value)
          }
        />
      </Modal>
    </>
  );
}