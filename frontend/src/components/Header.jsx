import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Search, Bell, Sun, Moon, AlertTriangle, CheckCircle, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const [notifications, setNotifications] = useState([
    { id: 1, titulo: 'Pedido Atrasado', mensagem: 'O pedido PED-2026-0003 está atrasado!', tipo: 'PEDIDO_ATRASADO', lida: false },
    { id: 2, titulo: 'Estoque Baixo', mensagem: 'Tinta Ciano Solvente atingiu o nível mínimo', tipo: 'ESTOQUE_BAIXO', lida: false },
    { id: 3, titulo: 'Mensagem WhatsApp', mensagem: 'Mariana enviou uma nova mensagem', tipo: 'WHATSAPP', lida: true }
  ]);

  const unreadCount = notifications.filter((n) => !n.lida).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/pedidos?busca=${encodeURIComponent(searchQuery)}`);
    }
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, lida: true })));
  };

  return (
    <header style={{
      height: '65px',
      backgroundColor: 'var(--bg-header)',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.75rem',
      position: 'sticky',
      top: 0,
      zIndex: 900
    }}>
      {/* Global Search Bar with Nav Icon */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <form onSubmit={handleSearchSubmit} style={{ position: 'relative', width: '360px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Pesquisar cliente, tel, pedido, WhatsApp, código..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '2.4rem', height: '40px', fontSize: '0.85rem' }}
          />
        </form>
      </div>

      {/* Header Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Dark Mode Switcher */}
        <button
          onClick={toggleTheme}
          title="Alternar Modo Claro / Escuro"
          style={{
            background: 'transparent',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            padding: '0.5rem',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          {theme === 'dark' ? <Sun size={20} color="#f59e0b" /> : <Moon size={20} color="#64748b" />}
        </button>

        {/* Realtime Notification Center Dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            title="Notificações"
            style={{
              background: 'transparent',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              padding: '0.5rem',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              position: 'relative'
            }}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: 'var(--danger)',
                color: '#ffffff',
                fontSize: '0.65rem',
                fontWeight: 800,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: '48px',
              width: '320px',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 1000,
              padding: '1rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Notificações Em Tempo Real</span>
                {unreadCount > 0 && (
                  <button onClick={markAllAsRead} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.75rem', cursor: 'pointer' }}>
                    Marcar lidas
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '280px', overflowY: 'auto' }}>
                {notifications.map((n) => (
                  <div key={n.id} style={{
                    padding: '0.6rem',
                    borderRadius: '6px',
                    backgroundColor: n.lida ? 'transparent' : 'var(--primary-light)',
                    borderLeft: `4px solid ${n.tipo === 'PEDIDO_ATRASADO' ? 'var(--danger)' : n.tipo === 'ESTOQUE_BAIXO' ? 'var(--warning)' : 'var(--primary)'}`
                  }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>{n.titulo}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{n.mensagem}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary)',
            color: '#ffffff',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.9rem'
          }}>
            {user?.nome ? user.nome.charAt(0) : 'U'}
          </div>
        </div>
      </div>
    </header>
  );
};
