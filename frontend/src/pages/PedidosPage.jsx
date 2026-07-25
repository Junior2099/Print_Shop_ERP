import React, { useState, useEffect } from 'react';
import { Modal } from '../components/Modal';
import { QRCodeSVG } from 'qrcode.react';
import { Plus, Search, QrCode, MessageSquare, History, CheckCircle, Clock, LayoutGrid, List, Trash2 } from 'lucide-react';
import api from '../services/api';

export const PedidosPage = () => {
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' ou 'tabela'

  const [pedidos, setPedidos] = useState([
    { id: 1, numeroPedido: 'PED-2026-0001', clienteNome: 'Empresa Alvorada LTDA', funcionarioNome: 'João Operador', servicoNome: 'Banner Lona 440g', prazo: '26/07/2026 18:00', status: 'EM_PRODUCAO', valorFinal: 120.00, qrcodeToken: 'TOKEN_PED_0001', urgencia: 'ALTA' },
    { id: 2, numeroPedido: 'PED-2026-0002', clienteNome: 'Mariana Silva', funcionarioNome: 'João Operador', servicoNome: 'Caneca Sublimada', prazo: '27/07/2026 12:00', status: 'APROVADO', valorFinal: 35.00, qrcodeToken: 'TOKEN_PED_0002', urgencia: 'MEDIA' },
    { id: 3, numeroPedido: 'PED-2026-0003', clienteNome: 'Escola Aprendizagem', funcionarioNome: 'João Operador', servicoNome: '1000 Panfletos Escolares', prazo: '24/07/2026 10:00', status: 'PRONTO', valorFinal: 140.00, qrcodeToken: 'TOKEN_PED_0003', urgencia: 'MEDIA' }
  ]);

  const [busca, setBusca] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQrCode, setSelectedQrCode] = useState(null);
  const [selectedHistory, setSelectedHistory] = useState(null);

  const [formData, setFormData] = useState({
    clienteId: 1,
    funcionarioId: 3,
    servicoId: 1,
    descricao: '',
    quantidade: 1,
    urgencia: 'MEDIA',
    prazo: new Date().toISOString().substring(0, 16),
    desconto: 0,
    observacoes: ''
  });

  const statusList = [
    'RECEBIDO', 'EM_ORCAMENTO', 'AGUARDANDO_APROVACAO', 'APROVADO',
    'EM_PRODUCAO', 'AGUARDANDO_MATERIAL', 'PRONTO', 'ENTREGUE', 'CANCELADO'
  ];

  const carregarPedidos = () => {
    api.get('/pedidos', { params: { busca } }).then((res) => {
      if (res.data && res.data.length > 0) setPedidos(res.data);
    }).catch(() => {});
  };

  useEffect(() => {
    carregarPedidos();
  }, [busca]);

  const handleCreatePedido = (e) => {
    e.preventDefault();
    api.post('/pedidos', {
      clienteId: formData.clienteId,
      funcionarioId: formData.funcionarioId,
      prazo: formData.prazo,
      urgencia: formData.urgencia,
      observacoes: formData.observacoes,
      itens: [{ servicoId: formData.servicoId, quantidade: formData.quantidade }]
    }).then(() => {
      carregarPedidos();
      setIsModalOpen(false);
    }).catch(() => {
      // Local fallback
      const novo = {
        id: Date.now(),
        numeroPedido: `PED-2026-000${pedidos.length + 1}`,
        clienteNome: 'Cliente Cadastrado',
        funcionarioNome: 'João Operador',
        servicoNome: 'Impressão Banner Lona 440g',
        prazo: formData.prazo.replace('T', ' '),
        status: 'RECEBIDO',
        valorFinal: 120.00,
        qrcodeToken: `TOKEN_PED_000${pedidos.length + 1}`,
        urgencia: formData.urgencia
      };
      setPedidos((prev) => [...prev, novo]);
      setIsModalOpen(false);
    });
  };

  const handleUpdateStatus = (pedidoId, novoStatus) => {
    api.patch(`/pedidos/${pedidoId}/status`, { statusNovo: novoStatus, observacao: `Status alterado para ${novoStatus}` })
      .then(() => carregarPedidos())
      .catch(() => {
        setPedidos((prev) => prev.map((p) => (p.id === pedidoId ? { ...p, status: novoStatus } : p)));
      });
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Tem certeza que deseja cancelar/excluir este pedido?')) {
      api.delete(`/pedidos/${id}`).then(() => carregarPedidos()).catch(() => {
        setPedidos((prev) => prev.filter((p) => p.id !== id));
      });
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'RECEBIDO': return <span className="badge badge-info">RECEBIDO</span>;
      case 'EM_ORCAMENTO': return <span className="badge badge-warning">EM ORÇAMENTO</span>;
      case 'AGUARDANDO_APROVACAO': return <span className="badge badge-warning">AGUARDANDO APROVAÇÃO</span>;
      case 'APROVADO': return <span className="badge badge-primary">APROVADO</span>;
      case 'EM_PRODUCAO': return <span className="badge badge-primary">EM PRODUÇÃO</span>;
      case 'PRONTO': return <span className="badge badge-success">PRONTO</span>;
      case 'ENTREGUE': return <span className="badge badge-success">ENTREGUE</span>;
      case 'CANCELADO': return <span className="badge badge-danger">CANCELADO</span>;
      default: return <span className="badge badge-secondary">{status}</span>;
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestão de Pedidos & Status</h1>
          <p className="page-subtitle">Acompanhamento KanBan em tempo real, QR Code de rastreio e auditoria de alterações</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <div style={{ display: 'flex', border: '1px solid var(--border-color)', borderRadius: '6px', overflow: 'hidden' }}>
            <button
              onClick={() => setViewMode('kanban')}
              className={`btn btn-sm ${viewMode === 'kanban' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: 0 }}
            >
              <LayoutGrid size={16} /> KanBan
            </button>
            <button
              onClick={() => setViewMode('tabela')}
              className={`btn btn-sm ${viewMode === 'tabela' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: 0 }}
            >
              <List size={16} /> Tabela
            </button>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
            <Plus size={18} /> Novo Pedido
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="card" style={{ marginBottom: '1.25rem', padding: '0.85rem 1.25rem' }}>
        <div style={{ position: 'relative', maxWidth: '400px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.4rem' }}
            placeholder="Buscar por nº pedido, cliente ou serviço..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </div>

      {/* View Mode: KanBan */}
      {viewMode === 'kanban' ? (
        <div className="kanban-board">
          {['RECEBIDO', 'APROVADO', 'EM_PRODUCAO', 'PRONTO', 'ENTREGUE'].map((colStatus) => {
            const listInCol = pedidos.filter((p) => p.status === colStatus);
            return (
              <div key={colStatus} className="kanban-column">
                <div className="kanban-column-title">
                  <span>{colStatus.replace('_', ' ')}</span>
                  <span className="badge badge-primary">{listInCol.length}</span>
                </div>
                {listInCol.map((p) => (
                  <div key={p.id} className="kanban-card" onClick={() => setSelectedHistory(p)}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                      <span style={{ fontWeight: 800, fontSize: '0.85rem' }}>{p.numeroPedido}</span>
                      <span className={`badge badge-${p.urgencia === 'ALTA' ? 'danger' : 'info'}`}>{p.urgencia}</span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.2rem' }}>{p.clienteNome}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>{p.servicoNome}</div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px dashed var(--border-color)' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--success)' }}>R$ {p.valorFinal.toFixed(2)}</span>
                      <div style={{ display: 'flex', gap: '0.3rem' }}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedQrCode(p);
                          }}
                          className="btn btn-sm btn-secondary"
                          title="QR Code de Acompanhamento"
                        >
                          <QrCode size={14} />
                        </button>
                        <button onClick={(e) => handleDelete(e, p.id)} title="Excluir Pedido" className="btn btn-sm btn-danger">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      ) : (
        /* View Mode: Tabela */
        <div className="card">
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Nº Pedido</th>
                  <th>Cliente</th>
                  <th>Serviço</th>
                  <th>Prazo</th>
                  <th>Status</th>
                  <th>Valor Final</th>
                  <th>QR Code</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {pedidos.map((p) => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 800 }}>{p.numeroPedido}</td>
                    <td>{p.clienteNome}</td>
                    <td>{p.servicoNome}</td>
                    <td>{p.prazo}</td>
                    <td>{getStatusBadge(p.status)}</td>
                    <td style={{ fontWeight: 700, color: 'var(--success)' }}>R$ {p.valorFinal.toFixed(2)}</td>
                    <td>
                      <button onClick={() => setSelectedQrCode(p)} className="btn btn-sm btn-secondary">
                        <QrCode size={14} /> Exibir
                      </button>
                    </td>
                    <td>
                      <select
                        className="form-select"
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                        value={p.status}
                        onChange={(e) => handleUpdateStatus(p.id, e.target.value)}
                      >
                        {statusList.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Criar Pedido */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Novo Pedido Gráfico">
        <form onSubmit={handleCreatePedido}>
          <div className="form-group">
            <label className="form-label">Cliente *</label>
            <select className="form-select" value={formData.clienteId} onChange={(e) => setFormData({ ...formData, clienteId: parseInt(e.target.value) })}>
              <option value={1}>Empresa Alvorada LTDA (5511988881111)</option>
              <option value={2}>Mariana Silva (5511977772222)</option>
              <option value={3}>Escola Aprendizagem (5511966663333)</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Serviço Gráfico *</label>
              <select className="form-select" value={formData.servicoId} onChange={(e) => setFormData({ ...formData, servicoId: parseInt(e.target.value) })}>
                <option value={1}>Impressão Banner Lona 440g - R$ 65,00</option>
                <option value={2}>Adesivo Personalizado Recortado - R$ 50,00</option>
                <option value={3}>Cartão de Visita 250g (1000 un) - R$ 95,00</option>
                <option value={4}>Caneca Personalizada Sublimada - R$ 35,00</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Quantidade</label>
              <input type="number" min={1} className="form-input" value={formData.quantidade} onChange={(e) => setFormData({ ...formData, quantidade: parseInt(e.target.value) })} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Nível de Urgência</label>
              <select className="form-select" value={formData.urgencia} onChange={(e) => setFormData({ ...formData, urgencia: e.target.value })}>
                <option value="BAIXA">Baixa</option>
                <option value="MEDIA">Média</option>
                <option value="ALTA">Alta</option>
                <option value="URGENTE">Urgente!</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Prazo de Entrega *</label>
              <input type="datetime-local" className="form-input" value={formData.prazo} onChange={(e) => setFormData({ ...formData, prazo: e.target.value })} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Observações da Impressão</label>
            <textarea className="form-textarea" rows={2} placeholder="Ex: ilhós a cada 50cm, sangria de 3mm..." value={formData.observacoes} onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })} />
          </div>

          <div className="modal-footer" style={{ padding: 0, marginTop: '1.5rem' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">Cancelar</button>
            <button type="submit" className="btn btn-primary">Gerar Pedido & Enviar ao WhatsApp</button>
          </div>
        </form>
      </Modal>

      {/* Modal QR Code */}
      <Modal isOpen={!!selectedQrCode} onClose={() => setSelectedQrCode(null)} title={`Código QR do Pedido - ${selectedQrCode?.numeroPedido}`}>
        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
          <QRCodeSVG value={selectedQrCode?.qrcodeToken || 'PED-2026-0001'} size={200} style={{ margin: '0 auto' }} />
          <h4 style={{ marginTop: '1rem', fontWeight: 800 }}>{selectedQrCode?.numeroPedido}</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Escaneie a câmera do celular para acompanhar o status deste pedido online sem precisar de login.
          </p>
        </div>
      </Modal>
    </div>
  );
};
