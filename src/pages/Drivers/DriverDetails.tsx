import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../../api/supabaseClient";
import { Card, message } from "antd";

export default function DriverDetails() {
  const { id } = useParams();
  const [driver, setDriver] = useState<any>(null);

  const fetchDriver = async () => {
    const { data, error } = await supabase
      .from("driver_profiles")
      .select(`
        *,
        users (*),
        vehicle_types (*),
        driver_documents (*)
      `)
      .eq("id", id)
      .single();

    if (error) {
      message.error("فشل تحميل البيانات");
      return;
    }

    setDriver(data);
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
        <p>الحالة: {driver.approval_status}</p>
      </Card>

      <Card title="الوثائق" style={{ marginTop: 20 }}>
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