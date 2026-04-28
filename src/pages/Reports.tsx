// src/pages/Reports.tsx
import { Table, Select } from 'antd';
import { useEffect, useState } from 'react';
import { supabase } from '../api/supabaseClient';

export default function Reports() {
  const [reports, setReports] = useState<any[]>([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const { data } = await supabase
      .from('reports')
      .select('*');

    setReports(data || []);
  };

  return (
    <Table dataSource={reports} rowKey="id">
      <Table.Column title="السبب" dataIndex="reason" />
      <Table.Column title="التفاصيل" dataIndex="details" />
      <Table.Column
        title="الحالة"
        render={(r) => (
          <Select
            value={r.status}
            options={[
              { value: 'pending' },
              { value: 'resolved' },
              { value: 'dismissed' },
            ]}
          />
        )}
      />
    </Table>
  );
}