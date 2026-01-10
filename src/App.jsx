import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import DashboardPage from "./features/dashboard/DashboardPage";
import POSPage from "./features/pos/POSPage";
import InventoryPage from "./features/inventory/InventoryPage";
import SalesHistoryPage from "./features/sales/SalesHistoryPage"; 
import FinancePage from "./features/finance/FinancePage"; 
import CustomersPage from "./features/customers/CustomersPage";
import SettingsPage from "./features/settings/SettingsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirección por defecto */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Layout Principal */}
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/pos" element={<POSPage />} />
          <Route path="/sales-history" element={<SalesHistoryPage />} /> {/* Nueva Ruta */}
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/finance" element={<FinancePage />} /> {/* Nueva Ruta */}
          <Route path="/customers" element={<CustomersPage/>} />
          <Route path="/settings" element={<SettingsPage/>} />
        </Route>

        <Route path="*" element={<div>404 - Página no encontrada</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;