import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDriverById } from "../../api/drivers";
import { Card, message } from "antd";

export default function DriverDetails() {
  const { id } = useParams();
  const [driver, setDriver] = useState<any>(null);

  const fetchDriver = async () => {
    try {
      const data = await getDriverById(id!);
      setDriver(data);
    } catch {
      message.error("فشل تحميل البيانات");
    }
  };

  useEffect(() => {
    fetchDriver();
  }, []);

  if (!driver) return <p>Loading...</p>;

  return (
    <div>
      <Card title="بيانات السائق">
        <p>الاسم: {driver.users?.full_name}</p>
        <p>الهاتف: {driver.users?.phone}</p>
        <p>المركبة: {driver.vehicle_types?.name}</p>
      </Card>

      <Card title="المستندات" style={{ marginTop: 20 }}>
        {driver.driver_documents?.map((doc: any) => (
          <div key={doc.id}>
            <p>{doc.document_type}</p>
            <img src={doc.image_url} width={200} />
          </div>
        ))}
      </Card>
    </div>
  );
}