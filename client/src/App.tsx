import { Navigate, Route, Routes } from "react-router-dom";

import DashboardLayout from "./layouts/dashboardLayout";
import DashboardPage from "./pages/dashboard/dashboardPage";
import ProductsPage from "./pages/products/productPage";
import GenerateProductPage from "./pages/products/generateProductPage";
import ProductEditorPage from "./pages/products/productEditorPage";
import StoresPage from "./pages/stores/storePage";
import HistoryPage from "./pages/history/historyPage";
import SettingsPage from "./pages/settings/settingsPage";
import LoginPage from "./pages/auth/loginPage";

import ProtectedRoute from "./components/auth/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/generate-product" element={<GenerateProductPage />} />
          <Route path="/products/:id/edit" element={<ProductEditorPage />} />
          <Route path="/stores" element={<StoresPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
