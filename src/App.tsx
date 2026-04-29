// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DriversList from "./pages/Drivers/DriversList";
import DriverDetails from "./pages/Drivers/DriverDetails";
import Orders from "./pages/Orders";
import Reports from "./pages/Reports";
import Vehicles from "./pages/Vehicles";
import MainLayout from "./layout/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/" element={
          <ProtectedRoute>
            <MainLayout><Dashboard /></MainLayout>
          </ProtectedRoute>
        }/>

        <Route path="/drivers" element={
          <ProtectedRoute>
            <MainLayout><DriversList /></MainLayout>
          </ProtectedRoute>
        }/>

        <Route path="/drivers/:id" element={
          <ProtectedRoute>
            <MainLayout><DriverDetails /></MainLayout>
          </ProtectedRoute>
        }/>

        <Route path="/orders" element={
          <ProtectedRoute>
            <MainLayout><Orders /></MainLayout>
          </ProtectedRoute>
        }/>

        <Route path="/reports" element={
          <ProtectedRoute>
            <MainLayout><Reports /></MainLayout>
          </ProtectedRoute>
        }/>

        <Route path="/vehicles" element={
          <ProtectedRoute>
            <MainLayout><Vehicles /></MainLayout>
          </ProtectedRoute>
        }/>
      </Routes>
    </BrowserRouter>
  );
}