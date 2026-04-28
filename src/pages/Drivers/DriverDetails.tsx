// src/pages/Drivers/DriverDetails.tsx
import { useEffect, useState } from 'react';
import { supabase } from '../../api/supabaseClient';
import { Button, Image, message } from 'antd';
import { useParams } from 'react-router-dom';

export default function DriverDetails() {
  const { id } = useParams();
  const [driver, setDriver] = useState<any>(null);
  const [docs, setDocs] = useState<any[]>([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const { data } = await supabase
      .from('driver_profiles')
      .select(`*, users(*)`)
      .eq('id', id)
      .single();

    const { data: documents } = await supabase
      .from('driver_documents')
      .select('*')
      .eq('driver_profile_id', id);

    setDriver(data);
    setDocs(documents || []);
  };

  const updateStatus = async (status: string) => {
    await supabase
      .from('driver_profiles')
      .update({ approval_status: status })
      .eq('id', id);

    message.success("تم التحديث");
  };

  return (
    <div>
      <h2>{driver?.users?.full_name}</h2>

      {docs.map((doc) => (
        <Image key={doc.id} src={doc.image_url} width={200} />
      ))}

      <Button onClick={() => updateStatus('approved')}>قبول</Button>
      <Button danger onClick={() => updateStatus('rejected')}>
        رفض
      </Button>
    </div>
  );
}