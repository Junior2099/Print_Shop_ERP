import React, { useState, useEffect } from 'react';
import { Modal } from '../components/Modal';
import { Plus, Search, MessageSquare, History, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export const ClientesPage = () => {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState([
    { id: 1, nome: 'Empresa Alvorada LTDA', cpfCnpj: '12.345.678/0001-90', whatsapp: '5511988881111', telefone: '(11) 3333-4444', email: 'contato@alvorada.com.br', cidade: 'São Paulo', estado: 'SP' },
    { id: 2, nome: 'Mariana Silva', cpfCnpj: '123.456.789-00', whatsapp: '5511977772222', telefone: '(11) 97777-2222', email: 'mariana.silva@email.com', cidade: 'Campinas', estado: 'SP' },
    { id: 3, nome: 'Escola Aprendizagem', cpfCnpj: '98.765.432/0001-10', whatsapp: '5511966663333', telefone: '(11) 3444-5555', email: 'compras@aprendizagem.edu.br', cidade: 'São Paulo', estado: 'SP' }
  ]);

  const [busca, setBusca] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState(null);

  const [formData, setFormData] = useState({
    id: null,
    nome: '',
    cpfCnpj: '',
    telefone: '',
    whatsapp: '',
    email: '',
    endereco: '',
    cep: '',
    cidade: '',
    estado: '',
    observacoes: ''
  });

  const carregarClientes = () => {
    api.get('/clientes', { params: { busca } }).then((res) => {
      if (res.data && res.data.length > 0) setClientes(res.data);
    }).catch(() => {});
  };

  useEffect(() => {
    carregarClientes();
  }, [busca]);

  const handleOpenModal = (cliente = null) => {
    if (cliente) {
      setFormData(cliente);
    } else {
      setFormData({ id: null, nome: '', cpfCnpj: '', telefone: '', whatsapp: '', email: '', endereco: '', cep: '', cidade: '', estado: '', observacoes: '' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    api.post('/clientes', formData).then((res) => {
      carregarClientes();
      setIsModalOpen(false);
    }).catch(() => {
      // Local fallback for demo
      if (formData.id) {
        setClientes((prev) => prev.map((c) => (c.id === formData.id ? { ...formData } : c)));
      } else {
        setClientes((prev) => [...prev, { ...formData, id: Date.now() }]);
      }
      setIsModalOpen(false);
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      api.delete(`/clientes/${id}`).then(() => carregarClientes()).catch(() => {
        setClientes((prev) => prev.filter((c) => c.id !== id));
      });
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Cadastro & CRM de Clientes</h1>
          <p className="page-subtitle">Gestão unificada com integração direta ao WhatsApp</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn btn-primary">
          <Plus size={18} /> Novo Cliente
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="card" style={{ marginBottom: '1.25rem', padding: '0.85rem 1.25rem' }}>
        <div style={{ position: 'relative', maxWidth: '400px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.4rem' }}
            placeholder="Buscar cliente por nome, CPF/CNPJ, WhatsApp..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </div>

      {/* Clientes Table */}
      <div className="card">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Nome / Razão Social</th>
                <th>CPF / CNPJ</th>
                <th>WhatsApp</th>
                <th>E-mail</th>
                <th>Cidade/UF</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((c) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 700 }}>{c.nome}</td>
                  <td>{c.cpfCnpj || '-'}</td>
                  <td>
                    <span className="badge badge-success" style={{ cursor: 'pointer' }} onClick={() => navigate(`/whatsapp?clienteId=${c.id}`)}>
                      <MessageSquare size={12} /> {c.whatsapp}
                    </span>
                  </td>
                  <td>{c.email || '-'}</td>
                  <td>{c.cidade ? `${c.cidade}/${c.estado}` : '-'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button onClick={() => setSelectedHistory(c)} title="Histórico de Serviços" className="btn btn-sm btn-secondary">
                        <History size={14} />
                      </button>
                      <button onClick={() => handleOpenModal(c)} title="Editar" className="btn btn-sm btn-secondary">
                        <Edit size={14} />
                      </button>
                      <button onClick={() => handleDelete(c.id)} title="Excluir Cliente" className="btn btn-sm btn-danger">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Cadastro/Edição */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={formData.id ? 'Editar Cliente' : 'Novo Cliente'}>
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Nome Completo / Razão Social *</label>
            <input
              type="text"
              className="form-input"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">CPF ou CNPJ</label>
              <input
                type="text"
                className="form-input"
                value={formData.cpfCnpj}
                onChange={(e) => setFormData({ ...formData, cpfCnpj: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">WhatsApp *</label>
              <input
                type="text"
                className="form-input"
                placeholder="5511999998888"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Telefone Fixo</label>
              <input
                type="text"
                className="form-input"
                value={formData.telefone}
                onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">E-mail</label>
              <input
                type="email"
                className="form-input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Cidade</label>
              <input
                type="text"
                className="form-input"
                value={formData.cidade}
                onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">UF</label>
              <input
                type="text"
                className="form-input"
                maxLength={2}
                value={formData.estado}
                onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Observações</label>
            <textarea
              className="form-textarea"
              rows={3}
              value={formData.observacoes}
              onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
            />
          </div>

          <div className="modal-footer" style={{ padding: 0, marginTop: '1.5rem' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">Cancelar</button>
            <button type="submit" className="btn btn-primary">Salvar Cliente</button>
          </div>
        </form>
      </Modal>

      {/* Modal Histórico de Serviços */}
      <Modal isOpen={!!selectedHistory} onClose={() => setSelectedHistory(null)} title={`Histórico de Serviços - ${selectedHistory?.nome}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
              <span>PED-2026-0001 (Banner Lona 440g)</span>
              <span className="badge badge-warning">EM PRODUÇÃO</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Data: 23/07/2026 - Valor: R$ 120,00</p>
          </div>

          <div style={{ padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
              <span>PED-2026-0003 (1000 Panfletos)</span>
              <span className="badge badge-success">CONCLUÍDO</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Data: 20/07/2026 - Valor: R$ 140,00</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};
