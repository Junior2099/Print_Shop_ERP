import React, { useState, useEffect } from 'react';
import { Modal } from '../components/Modal';
import { Plus, Search, Layers, Clock, DollarSign, Trash2 } from 'lucide-react';
import api from '../services/api';

export const ServicosPage = () => {
  const [servicos, setServicos] = useState([
    { id: 1, nome: 'Impressão Banner Lona 440g', categoria: 'Banner', preco: 65.00, tempoMedioMinutos: 45, descricao: 'Banner em lona 440g com acabamento em bastão e cordão', ativo: true },
    { id: 2, nome: 'Adesivo Personalizado Recortado', categoria: 'Adesivo', preco: 50.00, tempoMedioMinutos: 30, descricao: 'Adesivo em vinil com recorte eletrônico', ativo: true },
    { id: 3, nome: 'Cartão de Visita 250g (1000 un)', categoria: 'Cartão de Visita', preco: 95.00, tempoMedioMinutos: 120, descricao: 'Cartão 9x5cm verniz total frente', ativo: true },
    { id: 4, nome: 'Caneca Personalizada Sublimada', categoria: 'Caneca personalizada', preco: 35.00, tempoMedioMinutos: 20, descricao: 'Caneca de cerâmica com estampa personalizada', ativo: true },
    { id: 5, nome: 'Panfleto 10x14cm Couche 115g (1000 un)', categoria: 'Panfleto', preco: 140.00, tempoMedioMinutos: 180, descricao: 'Panfletos coloridos frente e verso', ativo: true },
    { id: 6, nome: 'Encadernação Espiral A4', categoria: 'Encadernação', preco: 12.00, tempoMedioMinutos: 15, descricao: 'Encadernação com capa transparente e espiral preto', ativo: true }
  ]);

  const [busca, setBusca] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    id: null,
    nome: '',
    descricao: '',
    preco: 0,
    tempoMedioMinutos: 30,
    categoria: 'Banner',
    ativo: true
  });

  const carregarServicos = () => {
    api.get('/servicos', { params: { busca } }).then((res) => {
      if (res.data && res.data.length > 0) setServicos(res.data);
    }).catch(() => {});
  };

  useEffect(() => {
    carregarServicos();
  }, [busca]);

  const handleOpenModal = (s = null) => {
    if (s) {
      setFormData(s);
    } else {
      setFormData({ id: null, nome: '', descricao: '', preco: 50.00, tempoMedioMinutos: 30, categoria: 'Impressão', ativo: true });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    api.post('/servicos', formData).then(() => {
      carregarServicos();
      setIsModalOpen(false);
    }).catch(() => {
      if (formData.id) {
        setServicos((prev) => prev.map((item) => (item.id === formData.id ? { ...formData } : item)));
      } else {
        setServicos((prev) => [...prev, { ...formData, id: Date.now() }]);
      }
      setIsModalOpen(false);
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este serviço do catálogo?')) {
      api.delete(`/servicos/${id}`).then(() => carregarServicos()).catch(() => {
        setServicos((prev) => prev.filter((s) => s.id !== id));
      });
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Catálogo de Serviços Gráficos</h1>
          <p className="page-subtitle">Configuração de preços, tempo médio de produção e categorias</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn btn-primary">
          <Plus size={18} /> Cadastrar Serviço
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
            placeholder="Pesquisar por nome de serviço ou categoria..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </div>

      {/* Grid of Services */}
      <div className="grid-cols-2">
        {servicos.map((s) => (
          <div key={s.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge badge-primary">{s.categoria}</span>
                <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                  <span className="badge badge-success">ATIVO</span>
                  <button onClick={() => handleDelete(s.id)} title="Excluir Serviço" className="btn btn-sm btn-danger" style={{ padding: '0.2rem 0.4rem' }}>
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.35rem' }}>{s.nome}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{s.descricao}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.85rem', borderTop: '1px solid var(--border-color)' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Tempo Estimado:</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <Clock size={14} /> {s.tempoMedioMinutos} minutos
                </span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Preço de Tabela:</span>
                <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>R$ {parseFloat(s.preco).toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Cadastro/Edição de Serviço */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={formData.id ? 'Editar Serviço' : 'Novo Serviço Gráfico'}>
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Nome do Serviço *</label>
            <input type="text" className="form-input" placeholder="Ex: Panfleto, Caneca, Plastificação..." value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Categoria *</label>
              <select className="form-select" value={formData.categoria} onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}>
                <option value="Impressão">Impressão</option>
                <option value="Banner">Banner</option>
                <option value="Adesivo">Adesivo</option>
                <option value="Cartão de Visita">Cartão de Visita</option>
                <option value="Panfleto">Panfleto</option>
                <option value="Encadernação">Encadernação</option>
                <option value="Plastificação">Plastificação</option>
                <option value="Currículo">Currículo</option>
                <option value="Foto 3x4">Foto 3x4</option>
                <option value="Caneca personalizada">Caneca personalizada</option>
                <option value="Camiseta">Camiseta</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Preço Base (R$) *</label>
              <input type="number" step="0.01" className="form-input" value={formData.preco} onChange={(e) => setFormData({ ...formData, preco: parseFloat(e.target.value) })} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Tempo Médio de Produção (em minutos)</label>
            <input type="number" className="form-input" value={formData.tempoMedioMinutos} onChange={(e) => setFormData({ ...formData, tempoMedioMinutos: parseInt(e.target.value) })} />
          </div>

          <div className="form-group">
            <label className="form-label">Descrição / Especificações</label>
            <textarea className="form-textarea" rows={3} value={formData.descricao} onChange={(e) => setFormData({ ...formData, descricao: e.target.value })} />
          </div>

          <div className="modal-footer" style={{ padding: 0, marginTop: '1.5rem' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">Cancelar</button>
            <button type="submit" className="btn btn-primary">Salvar Serviço</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
