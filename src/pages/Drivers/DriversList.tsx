// src/pages/Drivers/DriversList.tsx
import { Table, Button } from 'antd';
import { useEffect, useState } from 'react';
import { supabase } from '../../api/supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function DriversList() {
  const [drivers, setDrivers] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadDrivers();
  }, []);

  const loadDrivers = async () => {
    const { data } = await supabase
      .from('driver_profiles')
      .select(`
        *,
        users(full_name, phone),
        vehicle_types(name)
      `);

    setDrivers(data || []);
  };

  return (
    <Table dataSource={drivers} rowKey="id">
      <Table.Column title="الاسم" render={(r) => r.users?.full_name} />
      <Table.Column title="الهاتف" render={(r) => r.users?.phone} />
      <Table.Column title="المركبة" render={(r) => r.vehicle_types?.name} />
      <Table.Column title="الحالة" dataIndex="approval_status" />
      <Table.Column
        title="تفاصيل"
        render={(r) => (
          <Button onClick={() => navigate(`/drivers/${r.id}`)}>
            عرض
          </Button>
        )}
      />
    </Table>
  );
}