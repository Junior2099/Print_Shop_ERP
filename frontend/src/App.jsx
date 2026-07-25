import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';

import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { ClientesPage } from './pages/ClientesPage';
import { WhatsAppPage } from './pages/WhatsAppPage';
import { EstoquePage } from './pages/EstoquePage';
import { ServicosPage } from './pages/ServicosPage';
import { PedidosPage } from './pages/PedidosPage';
import { ProducaoPage } from './pages/ProducaoPage';
import { FinanceiroPage } from './pages/FinanceiroPage';
import { FuncionariosPage } from './pages/FuncionariosPage';
import { AgendaPage } from './pages/AgendaPage';
import { RelatoriosPage } from './pages/RelatoriosPage';
import { QrCodeTrackerPage } from './pages/QrCodeTrackerPage';

const ProtectedLayout = () => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <Routes>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/whatsapp" element={<WhatsAppPage />} />
          <Route path="/estoque" element={<EstoquePage />} />
          <Route path="/servicos" element={<ServicosPage />} />
          <Route path="/pedidos" element={<PedidosPage />} />
          <Route path="/producao" element={<ProducaoPage />} />
          <Route path="/financeiro" element={<FinanceiroPage />} />
          <Route path="/funcionarios" element={<FuncionariosPage />} />
          <Route path="/agenda" element={<AgendaPage />} />
          <Route path="/relatorios" element={<RelatoriosPage />} />
          <Route path="/impressao" element={<RelatoriosPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/rastreio/:token" element={<QrCodeTrackerPage />} />
            <Route path="/*" element={<ProtectedLayout />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
