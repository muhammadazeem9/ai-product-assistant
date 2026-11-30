import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/dashboardLayout";
import DashboardPage from "./pages/dashboard/dashboardPage";
import ProductsPage from "./pages/products/productPage";

function LoginPage() {
  return <h1>Login Page</h1>;
}

function StoresPage() {
  return <h1>Store Connections</h1>;
}

function SettingsPage() {
  return <h1>Application Settings</h1>;
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/stores" element={<StoresPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

export default App;
