// src/components/ProtectedRoute.tsx
import { useEffect, useState } from "react";
import { supabase } from "../api/supabaseClient";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }: any) {
  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      setAllowed(false);
      setLoading(false);
      return;
    }

    const { data: user } = await supabase
      .from("users")
      .select("role")
      .eq("id", data.user.id)
      .single();

    if (user?.role === "admin") {
      setAllowed(true);
    }

    setLoading(false);
  };

  if (loading) return <p>Loading...</p>;

  if (!allowed) return <Navigate to="/login" />;

  return children;
}