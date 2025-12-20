import { Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import ShopLayout from "../../layouts/ShopLayout";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<ShopLayout />} />
      <Route path="/admin/*" element={<AdminLayout />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
