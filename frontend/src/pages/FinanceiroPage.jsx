import React, { useState } from 'react';
import { Modal } from '../components/Modal';
import { StatCard } from '../components/StatCard';
import { DollarSign, ArrowUpCircle, ArrowDownCircle, Plus, Calendar, CreditCard } from 'lucide-react';

export const FinanceiroPage = () => {
  const [transacoes, setTransacoes] = useState([
    { id: 1, descricao: 'Recebimento Pedido PED-2026-0001', tipo: 'RECEITA', categoria: 'Venda de Serviços', valor: 120.00, formaPagamento: 'PIX', dataVencimento: '25/07/2026', status: 'PAGO' },
    { id: 2, descricao: 'Pagamento Conta de Luz', tipo: 'DESPESA', categoria: 'Energia Elétrica', valor: 480.50, formaPagamento: 'BOLETO', dataVencimento: '30/07/2026', status: 'PENDENTE' },
    { id: 3, descricao: 'Pagamento Internet Fibra', tipo: 'DESPESA', categoria: 'Internet e Telefone', valor: 150.00, formaPagamento: 'PIX', dataVencimento: '25/07/2026', status: 'PAGO' },
    { id: 4, descricao: 'Aluguel do Galpão', tipo: 'DESPESA', categoria: 'Aluguel do Galpão', valor: 2200.00, formaPagamento: 'TRANSFERENCIA', dataVencimento: '05/08/2026', status: 'PENDENTE' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    descricao: '',
    tipo: 'DESPESA',
    categoria: 'Água',
    valor: 0,
    formaPagamento: 'PIX',
    parcelado: false,
    numeroParcelas: 1,
    dataVencimento: new Date().toISOString().substring(0, 10),
    observacoes: ''
  });

  const handleSave = (e) => {
    e.preventDefault();
    const nova = {
      id: Date.now(),
      ...formData,
      status: 'PENDENTE',
      dataVencimento: formData.dataVencimento.split('-').reverse().join('/')
    };
    setTransacoes((prev) => [nova, ...prev]);
    setIsModalOpen(false);
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Controle Financeiro & Fluxo de Caixa</h1>
          <p className="page-subtitle">Gestão de receitas, despesas (água, luz, aluguel, fornecedores) e contas a pagar/receber</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={18} /> Novo Lançamento
        </button>
      </div>

      {/* KPI Cards Financeiros */}
      <div className="grid-cols-4" style={{ marginBottom: '1.5rem' }}>
        <StatCard title="Faturamento do Dia" value="R$ 450,00" icon={ArrowUpCircle} color="var(--success)" />
        <StatCard title="Faturamento do Mês" value="R$ 18.500,00" icon={DollarSign} color="var(--primary)" />
        <StatCard title="Gastos do Mês" value="R$ 6.200,00" icon={ArrowDownCircle} color="var(--danger)" />
        <StatCard title="Lucro Estimado" value="R$ 12.300,00" icon={CreditCard} color="var(--info)" />
      </div>

      {/* Tabela de Lançamentos */}
      <div className="card">
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Lançamentos Financeiros</h3>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Tipo</th>
                <th>Categoria</th>
                <th>Forma Pagamento</th>
                <th>Vencimento</th>
                <th>Valor (R$)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transacoes.map((t) => (
                <tr key={t.id}>
                  <td style={{ fontWeight: 700 }}>{t.descricao}</td>
                  <td>
                    <span className={`badge badge-${t.tipo === 'RECEITA' ? 'success' : 'danger'}`}>
                      {t.tipo}
                    </span>
                  </td>
                  <td>{t.categoria}</td>
                  <td>{t.formaPagamento}</td>
                  <td>{t.dataVencimento}</td>
                  <td style={{ fontWeight: 800, color: t.tipo === 'RECEITA' ? 'var(--success)' : 'var(--danger)' }}>
                    {t.tipo === 'RECEITA' ? '+' : '-'} R$ {parseFloat(t.valor).toFixed(2)}
                  </td>
                  <td>
                    <span className={`badge badge-${t.status === 'PAGO' ? 'success' : 'warning'}`}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Lançamento */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Novo Lançamento Financeiro">
        <form onSubmit={handleSave}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Tipo de Lançamento *</label>
              <select className="form-select" value={formData.tipo} onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}>
                <option value="DESPESA">DESPESA (Saída)</option>
                <option value="RECEITA">RECEITA (Entrada)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Categoria *</label>
              <select className="form-select" value={formData.categoria} onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}>
                <option value="Água">Água</option>
                <option value="Energia Elétrica">Energia Elétrica</option>
                <option value="Internet e Telefone">Internet e Telefone</option>
                <option value="Aluguel do Galpão">Aluguel do Galpão</option>
                <option value="Salários e Encargos">Salários e Encargos</option>
                <option value="Fornecedores de Insumos">Fornecedores de Insumos</option>
                <option value="Impostos (Simples/DAS)">Impostos</option>
                <option value="Combustível e Transporte">Combustível</option>
                <option value="Outras despesas">Outras despesas</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Descrição do Lançamento *</label>
            <input type="text" className="form-input" placeholder="Ex: Conta de Luz Março, Compra de Lonas" value={formData.descricao} onChange={(e) => setFormData({ ...formData, descricao: e.target.value })} required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Valor (R$) *</label>
              <input type="number" step="0.01" className="form-input" value={formData.valor} onChange={(e) => setFormData({ ...formData, valor: parseFloat(e.target.value) })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Forma de Pagamento *</label>
              <select className="form-select" value={formData.formaPagamento} onChange={(e) => setFormData({ ...formData, formaPagamento: e.target.value })}>
                <option value="PIX">PIX</option>
                <option value="DINHEIRO">Dinheiro</option>
                <option value="CARTAO_CREDITO">Cartão de Crédito</option>
                <option value="CARTAO_DEBITO">Cartão de Débito</option>
                <option value="BOLETO">Boleto Bancário</option>
                <option value="TRANSFERENCIA">Transferência / TED</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Data de Vencimento *</label>
            <input type="date" className="form-input" value={formData.dataVencimento} onChange={(e) => setFormData({ ...formData, dataVencimento: e.target.value })} required />
          </div>

          <div className="modal-footer" style={{ padding: 0, marginTop: '1.5rem' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">Cancelar</button>
            <button type="submit" className="btn btn-primary">Salvar Lançamento</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
