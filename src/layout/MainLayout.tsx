// src/layout/MainLayout.tsx
import { Layout, Menu } from 'antd';
import { Link } from 'react-router-dom';

const { Sider, Content } = Layout;

export default function MainLayout({ children }: any) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider>
        <Menu theme="dark">
          <Menu.Item key="1"><Link to="/">Dashboard</Link></Menu.Item>
          <Menu.Item key="2"><Link to="/drivers">Drivers</Link></Menu.Item>
          <Menu.Item key="3"><Link to="/vehicles">Vehicles</Link></Menu.Item>
          <Menu.Item key="4"><Link to="/orders">Orders</Link></Menu.Item>
          <Menu.Item key="5"><Link to="/reports">Reports</Link></Menu.Item>
        </Menu>
      </Sider>
      <Content style={{ padding: 20 }}>{children}</Content>
    </Layout>
  );
}