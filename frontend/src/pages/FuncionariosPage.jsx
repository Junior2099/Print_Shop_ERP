import React, { useState } from 'react';
import { Modal } from '../components/Modal';
import { Plus, UserCheck, ShieldCheck, Lock, ToggleLeft, ToggleRight } from 'lucide-react';
import api from '../services/api';

export const FuncionariosPage = () => {
  const [funcionarios, setFuncionarios] = useState([
    { id: 1, nome: 'Administrador Geral', cargo: 'Administrador do Sistema', login: 'admin', telefone: '(11) 99999-0001', ativo: true, roles: ['ROLE_ADMIN'] },
    { id: 2, nome: 'Carlos Gerente', cargo: 'Gerente Operacional', login: 'gerente', telefone: '(11) 99999-0002', ativo: true, roles: ['ROLE_GERENTE'] },
    { id: 3, nome: 'João Operador', cargo: 'Impressor Digital', login: 'funcionario', telefone: '(11) 99999-0003', ativo: true, roles: ['ROLE_FUNCIONARIO'] }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    cargo: '',
    telefone: '',
    login: '',
    senha: '',
    role: 'ROLE_FUNCIONARIO'
  });

  const handleToggleAtivo = (id) => {
    setFuncionarios((prev) => prev.map((f) => (f.id === id ? { ...f, ativo: !f.ativo } : f)));
    api.patch(`/funcionarios/${id}/status`).catch(() => {});
  };

  const handleSave = (e) => {
    e.preventDefault();
    const novo = {
      id: Date.now(),
      nome: formData.nome,
      cargo: formData.cargo,
      login: formData.login,
      telefone: formData.telefone,
      ativo: true,
      roles: [formData.role]
    };
    setFuncionarios((prev) => [...prev, novo]);
    setIsModalOpen(false);
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Controle de Funcionários & Permissões RBAC</h1>
          <p className="page-subtitle">Cadastro de colaboradores, definição de cargos, logins e status de acesso</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={18} /> Novo Colaborador
        </button>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Cargo</th>
                <th>Telefone</th>
                <th>Login</th>
                <th>Perfil RBAC</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {funcionarios.map((f) => (
                <tr key={f.id}>
                  <td style={{ fontWeight: 700 }}>{f.nome}</td>
                  <td>{f.cargo}</td>
                  <td>{f.telefone}</td>
                  <td><span style={{ fontFamily: 'monospace' }}>{f.login}</span></td>
                  <td>
                    <span className={`badge badge-${f.roles.includes('ROLE_ADMIN') ? 'danger' : f.roles.includes('ROLE_GERENTE') ? 'warning' : 'primary'}`}>
                      {f.roles.join(', ')}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${f.ativo ? 'success' : 'danger'}`}>
                      {f.ativo ? 'ATIVO' : 'INATIVO'}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => handleToggleAtivo(f.id)} className="btn btn-sm btn-secondary">
                      {f.ativo ? 'Desativar' : 'Ativar'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Cadastro Funcionario */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Cadastrar Funcionário">
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Nome Completo *</label>
            <input type="text" className="form-input" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Cargo *</label>
              <input type="text" className="form-input" placeholder="Ex: Impressor, Designer, Atendente" value={formData.cargo} onChange={(e) => setFormData({ ...formData, cargo: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Telefone</label>
              <input type="text" className="form-input" value={formData.telefone} onChange={(e) => setFormData({ ...formData, telefone: e.target.value })} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Login de Acesso *</label>
              <input type="text" className="form-input" value={formData.login} onChange={(e) => setFormData({ ...formData, login: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Senha *</label>
              <input type="password" className="form-input" value={formData.senha} onChange={(e) => setFormData({ ...formData, senha: e.target.value })} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Nível de Permissão (Perfil RBAC) *</label>
            <select className="form-select" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
              <option value="ROLE_FUNCIONARIO">Funcionário (Apenas visualização de pedidos atribuídos e alteração de status)</option>
              <option value="ROLE_GERENTE">Gerente (Clientes, estoque, produtos, serviços, gastos e acompanhar pedidos)</option>
              <option value="ROLE_ADMIN">Administrador (Acesso total e absoluto a tudo)</option>
            </select>
          </div>

          <div className="modal-footer" style={{ padding: 0, marginTop: '1.5rem' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">Cancelar</button>
            <button type="submit" className="btn btn-primary">Cadastrar Funcionário</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
