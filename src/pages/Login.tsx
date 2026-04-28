// src/pages/Login.tsx
import { Button, Form, Input, message } from 'antd';
import { supabase } from '../api/supabaseClient';

export default function Login() {
  const onFinish = async (values: any) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) return message.error("فشل تسجيل الدخول");

    const userId = data.user.id;

    const { data: user } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (user.role !== 'admin') {
      message.error("ليس لديك صلاحية دخول");
      await supabase.auth.signOut();
      return;
    }

    window.location.href = "/";
  };

  return (
    <Form onFinish={onFinish}>
      <Input name="email" placeholder="Email" />
      <Input.Password name="password" placeholder="Password" />
      <Button htmlType="submit">دخول</Button>
    </Form>
  );
}