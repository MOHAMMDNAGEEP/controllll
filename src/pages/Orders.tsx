// src/pages/Orders.tsx
import { Table, Select } from 'antd';
import { useEffect, useState } from 'react';
import { supabase } from '../api/supabaseClient';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const { data } = await supabase
      .from('orders')
      .select(`*, customer:users!customer_id(full_name), driver:users!driver_id(full_name)`);

    setOrders(data || []);
  };

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', id);
    load();
  };

  return (
    <Table dataSource={orders} rowKey="id">
      <Table.Column title="العميل" render={(r) => r.customer?.full_name} />
      <Table.Column title="السائق" render={(r) => r.driver?.full_name} />
      <Table.Column title="السعر" dataIndex="estimated_price" />
      <Table.Column
        title="الحالة"
        render={(r) => (
          <Select
            value={r.status}
            onChange={(v) => updateStatus(r.id, v)}
            options={[
              { value: 'pending' },
              { value: 'accepted' },
              { value: 'completed' },
              { value: 'cancelled' },
            ]}
          />
        )}
      />
    </Table>
  );
}