import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, message, Space, Tag } from 'antd';
import { PlusOutlined, EditOutlined } from '@ant-design/icons';
import { supabase } from '../api/supabaseClient';

const { Option } = Select;

export default function Vehicles() {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    const { data } = await supabase
      .from('vehicle_types')
      .select('*')
      .order('name');
    setVehicles(data || []);
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    if (editingVehicle) {
      await supabase
        .from('vehicle_types')
        .update(values)
        .eq('id', editingVehicle.id);
      message.success('تم تعديل المركبة');
    } else {
      await supabase.from('vehicle_types').insert([values]);
      message.success('تمت إضافة المركبة');
    }
    setLoading(false);
    setVisible(false);
    setEditingVehicle(null);
    form.resetFields();
    loadVehicles();
  };

  const handleToggle = async (record: any) => {
    await supabase
      .from('vehicle_types')
      .update({ is_active: !record.is_active })
      .eq('id', record.id);
    message.success('تم تحديث الحالة');
    loadVehicles();
  };

  const columns = [
    {
      title: 'الاسم',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'الوصف',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'الفئة',
      dataIndex: 'category',
      key: 'category',
      render: (val: string) => <Tag>{val}</Tag>,
    },
    {
      title: 'سعر الكيلومتر',
      dataIndex: 'base_price_per_km',
      key: 'base_price_per_km',
    },
    {
      title: 'نشط',
      dataIndex: 'is_active',
      key: 'is_active',
      render: (active: boolean, record: any) => (
        <Button
          type={active ? 'primary' : 'default'}
          danger={!active}
          onClick={() => handleToggle(record)}
        >
          {active ? 'مفعل' : 'معطل'}
        </Button>
      ),
    },
    {
      title: 'تعديل',
      key: 'actions',
      render: (_: any, record: any) => (
        <Button
          icon={<EditOutlined />}
          onClick={() => {
            setEditingVehicle(record);
            form.setFieldsValue(record);
            setVisible(true);
          }}
        />
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>أنواع المركبات</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingVehicle(null);
            form.resetFields();
            setVisible(true);
          }}
        >
          إضافة مركبة
        </Button>
      </div>

      <Table dataSource={vehicles} columns={columns} rowKey="id" />

      <Modal
        title={editingVehicle ? 'تعديل المركبة' : 'إضافة مركبة جديدة'}
        open={visible}
        onCancel={() => {
          setVisible(false);
          setEditingVehicle(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        confirmLoading={loading}
        okText={editingVehicle ? 'تحديث' : 'إضافة'}
        cancelText="إلغاء"
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="name"
            label="الاسم"
            rules={[{ required: true, message: 'الاسم مطلوب' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="description" label="الوصف">
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item
            name="category"
            label="الفئة"
            rules={[{ required: true }]}
            initialValue="medium"
          >
            <Select>
              <Option value="light">خفيفة</Option>
              <Option value="medium">متوسطة</Option>
              <Option value="heavy">ثقيلة</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="base_price_per_km"
            label="سعر الكيلومتر (ج.س)"
            rules={[{ required: true }]}
          >
            <Input type="number" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}