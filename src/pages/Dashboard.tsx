// src/pages/Dashboard.tsx
import { useEffect, useState } from 'react';
import { Card, Row, Col } from 'antd';
import { supabase } from '../api/supabaseClient';

export default function Dashboard() {
  const [stats, setStats] = useState<any>({});

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const users = await supabase.from('users').select('*', { count: 'exact' });
    const drivers = await supabase
      .from('driver_profiles')
      .select('*')
      .eq('approval_status', 'pending');

    const orders = await supabase
      .from('orders')
      .select('*')
      .eq('status', 'started');

    setStats({
      users: users.count,
      pendingDrivers: drivers.data?.length,
      activeOrders: orders.data?.length,
    });
  };

  return (
    <Row gutter={16}>
      <Col span={8}><Card>المستخدمين: {stats.users}</Card></Col>
      <Col span={8}><Card>سائقين قيد المراجعة: {stats.pendingDrivers}</Card></Col>
      <Col span={8}><Card>رحلات نشطة: {stats.activeOrders}</Card></Col>
    </Row>
  );
}