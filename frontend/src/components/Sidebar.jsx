import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  Package,
  Layers,
  ShoppingBag,
  Cpu,
  DollarSign,
  UserCheck,
  Calendar,
  FileText,
  Printer,
  Search,
  LogOut
} from 'lucide-react';

export const Sidebar = () => {
  const { user, logout, hasRole } = useAuth();

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, role: 'ROLE_FUNCIONARIO' },
    { label: 'Pedidos', path: '/pedidos', icon: ShoppingBag, role: 'ROLE_FUNCIONARIO' },
    { label: 'Ordem Produção', path: '/producao', icon: Cpu, role: 'ROLE_FUNCIONARIO' },
    { label: 'WhatsApp', path: '/whatsapp', icon: MessageSquare, role: 'ROLE_GERENTE' },
    { label: 'Clientes', path: '/clientes', icon: Users, role: 'ROLE_GERENTE' },
    { label: 'Estoque', path: '/estoque', icon: Package, role: 'ROLE_GERENTE' },
    { label: 'Serviços', path: '/servicos', icon: Layers, role: 'ROLE_GERENTE' },
    { label: 'Financeiro', path: '/financeiro', icon: DollarSign, role: 'ROLE_GERENTE' },
    { label: 'Funcionários', path: '/funcionarios', icon: UserCheck, role: 'ROLE_ADMIN' },
    { label: 'Agenda', path: '/agenda', icon: Calendar, role: 'ROLE_GERENTE' },
    { label: 'Relatórios & Impressão', path: '/relatorios', icon: FileText, role: 'ROLE_GERENTE' }
  ];

  return (
    <aside className="sidebar" style={{
      width: '260px',
      backgroundColor: 'var(--bg-sidebar)',
      color: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      flexShrink: 0
    }}>
      {/* Brand Header */}
      <div style={{
        padding: '1.5rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)'
        }}>
          <Printer size={24} color="#ffffff" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.3px' }}>
            ERP GRÁFICA
          </h1>
          <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Solução Rápida v1.0</span>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ padding: '1rem 0.75rem', flex: 1, overflowY: 'auto' }}>
        <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', padding: '0.5rem 0.75rem 0.25rem' }}>
          Menu Principal
        </div>
        {menuItems.map((item) => {
          if (!hasRole(item.role)) return null;
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                padding: '0.7rem 0.85rem',
                borderRadius: '8px',
                color: isActive ? '#ffffff' : '#94a3b8',
                backgroundColor: isActive ? '#3b82f6' : 'transparent',
                fontWeight: isActive ? 700 : 500,
                fontSize: '0.9rem',
                textDecoration: 'none',
                marginBottom: '0.3rem',
                transition: 'all 0.2s ease'
              })}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User Info & Logout */}
      <div style={{
        padding: '1.25rem 1rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        backgroundColor: 'rgba(0,0,0,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ overflow: 'hidden' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ffffff', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
            {user?.nome || 'Usuário'}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
            {user?.cargo || 'Operador'}
          </div>
        </div>
        <button
          onClick={logout}
          title="Sair do ERP"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#ef4444',
            cursor: 'pointer',
            padding: '0.4rem',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <LogOut size={20} />
        </button>
      </div>
    </aside>
  );
};
