import React, { useState, useEffect } from 'react';
import { useParams } from 'react';
import { Printer, CheckCircle2, Clock, PackageCheck } from 'lucide-react';
import api from '../services/api';

export const QrCodeTrackerPage = () => {
  const { token } = useParams();
  const [pedido, setPedido] = useState({
    numeroPedido: 'PED-2026-0001',
    clienteNome: 'Empresa Alvorada LTDA',
    servicoNome: 'Banner Lona 440g 2x1m',
    prazo: '26/07/2026 18:00',
    status: 'EM_PRODUCAO',
    valorFinal: 120.00
  });

  useEffect(() => {
    if (token) {
      api.get(`/pedidos/qrcode/${token}`).then((res) => {
        if (res.data) setPedido(res.data);
      }).catch(() => {});
    }
  }, [token]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '480px', padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 0.75rem'
          }}>
            <Printer size={28} color="#ffffff" />
          </div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Gráfica Rápida Express</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Acompanhamento de Status do Pedido</p>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700 }}>NÚMERO DO PEDIDO</span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>{pedido.numeroPedido}</h3>
          <span className="badge badge-primary" style={{ marginTop: '0.35rem' }}>{pedido.status.replace('_', ' ')}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Cliente:</span>
            <span style={{ fontWeight: 700 }}>{pedido.clienteNome}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Serviço:</span>
            <span style={{ fontWeight: 700 }}>{pedido.servicoNome}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Previsão de Entrega:</span>
            <span style={{ fontWeight: 700, color: 'var(--warning)' }}>{pedido.prazo}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Valor Total:</span>
            <span style={{ fontWeight: 800, color: 'var(--success)' }}>R$ {parseFloat(pedido.valorFinal).toFixed(2)}</span>
          </div>
        </div>

        <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
          Atualizado em tempo real pelo sistema ERP da Gráfica.
        </div>
      </div>
    </div>
  );
};
