import React, { useState } from 'react';
import { Modal } from '../components/Modal';
import { Plus, Calendar as CalendarIcon, Clock, CheckCircle2 } from 'lucide-react';

export const AgendaPage = () => {
  const [eventos, setEventos] = useState([
    { id: 1, titulo: 'Entrega Banner Empresa Alvorada', tipo: 'ENTREGA', dataHora: '26/07/2026 14:00', concluido: false, descricao: 'Entregar na Av. Paulista, 1000' },
    { id: 2, titulo: 'Retirada Caneca Mariana', tipo: 'RETIRADA', dataHora: '27/07/2026 10:30', concluido: false, descricao: 'Cliente vem buscar no balcão' },
    { id: 3, titulo: 'Início Impressão Panfletos', tipo: 'PRODUCAO', dataHora: '25/07/2026 09:00', concluido: true, descricao: 'Rodar 1000 panfletos na offset' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    tipo: 'ENTREGA',
    dataHoraInicio: new Date().toISOString().substring(0, 16),
    descricao: ''
  });

  const handleToggle = (id) => {
    setEventos((prev) => prev.map((ev) => (ev.id === id ? { ...ev, concluido: !ev.concluido } : ev)));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const novo = {
      id: Date.now(),
      titulo: formData.titulo,
      tipo: formData.tipo,
      dataHora: formData.dataHoraInicio.replace('T', ' '),
      concluido: false,
      descricao: formData.descricao
    };
    setEventos((prev) => [...prev, novo]);
    setIsModalOpen(false);
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Agenda & Calendário de Compromissos</h1>
          <p className="page-subtitle">Prazos de entrega, retiradas no balcão e lembretes de produção</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={18} /> Novo Evento / Lembrete
        </button>
      </div>

      <div className="grid-cols-2">
        {eventos.map((ev) => (
          <div key={ev.id} className="card" style={{ opacity: ev.concluido ? 0.65 : 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span className={`badge badge-${ev.tipo === 'ENTREGA' ? 'danger' : ev.tipo === 'RETIRADA' ? 'warning' : 'primary'}`}>
                {ev.tipo}
              </span>
              <button onClick={() => handleToggle(ev.id)} className={`btn btn-sm ${ev.concluido ? 'btn-success' : 'btn-secondary'}`}>
                <CheckCircle2 size={14} /> {ev.concluido ? 'Concluído' : 'Marcar Concluído'}
              </button>
            </div>

            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.35rem', textDecoration: ev.concluido ? 'line-through' : 'none' }}>
              {ev.titulo}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>{ev.descricao}</p>

            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={16} /> {ev.dataHora}
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Agendar Evento / Lembrete">
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Título do Evento *</label>
            <input type="text" className="form-input" placeholder="Ex: Entrega de Banners" value={formData.titulo} onChange={(e) => setFormData({ ...formData, titulo: e.target.value })} required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Tipo de Evento *</label>
              <select className="form-select" value={formData.tipo} onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}>
                <option value="ENTREGA">Entrega no Cliente</option>
                <option value="RETIRADA">Retirada no Balcão</option>
                <option value="PRODUCAO">Turno de Produção</option>
                <option value="LEMBRETE">Lembrete Geral</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Data e Hora *</label>
              <input type="datetime-local" className="form-input" value={formData.dataHoraInicio} onChange={(e) => setFormData({ ...formData, dataHoraInicio: e.target.value })} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Detalhes</label>
            <textarea className="form-textarea" rows={3} value={formData.descricao} onChange={(e) => setFormData({ ...formData, descricao: e.target.value })} />
          </div>

          <div className="modal-footer" style={{ padding: 0, marginTop: '1.5rem' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">Cancelar</button>
            <button type="submit" className="btn btn-primary">Salvar Evento</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
