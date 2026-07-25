import React, { useState, useEffect } from 'react';
import { Modal } from '../components/Modal';
import { Plus, Search, AlertTriangle, Barcode, ArrowUpRight, ArrowDownLeft, Trash2 } from 'lucide-react';
import api from '../services/api';

export const EstoquePage = () => {
  const [produtos, setProdutos] = useState([
    { id: 1, nome: 'Papel Lona Vinil 440g BR', categoria: 'Lonas', fornecedor: 'Mídia Suprimentos', codigoBarras: '789100000001', quantidade: 150.0, quantidadeMinima: 30.0, valorCompra: 12.50, valorVenda: 45.00, unidade: 'M2', estoqueBaixo: false },
    { id: 2, nome: 'Papel Couché 150g A4 (Pacote 500fls)', categoria: 'Papeis', fornecedor: 'PaperCo', codigoBarras: '789100000002', quantidade: 45.0, quantidadeMinima: 10.0, valorCompra: 35.00, valorVenda: 90.00, unidade: 'PCT', estoqueBaixo: false },
    { id: 3, nome: 'Tinta Solvente Ciano (1 Liter)', categoria: 'Tintas', fornecedor: 'InkTech', codigoBarras: '789100000003', quantidade: 2.0, quantidadeMinima: 3.0, valorCompra: 120.00, valorVenda: 250.00, unidade: 'UN', estoqueBaixo: true },
    { id: 4, nome: 'Caneca de Porcelana Branca 325ml', categoria: 'Sublimação', fornecedor: 'SubliPrim', codigoBarras: '789100000005', quantidade: 18.0, quantidadeMinima: 20.0, valorCompra: 7.80, valorVenda: 28.00, unidade: 'UN', estoqueBaixo: true }
  ]);

  const [busca, setBusca] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMovModalOpen, setIsMovModalOpen] = useState(false);
  const [selectedProduto, setSelectedProduto] = useState(null);

  const [formData, setFormData] = useState({
    id: null,
    nome: '',
    categoria: '',
    fornecedor: '',
    codigoBarras: '',
    quantidade: 0,
    quantidadeMinima: 0,
    valorCompra: 0,
    valorVenda: 0,
    localizacao: '',
    unidade: 'UN'
  });

  const [movData, setMovData] = useState({
    produtoId: null,
    tipo: 'ENTRADA',
    quantidade: 1,
    motivo: ''
  });

  const carregarProdutos = () => {
    api.get('/estoque', { params: { busca } }).then((res) => {
      if (res.data && res.data.length > 0) setProdutos(res.data);
    }).catch(() => {});
  };

  useEffect(() => {
    carregarProdutos();
  }, [busca]);

  const handleOpenModal = (produto = null) => {
    if (produto) {
      setFormData(produto);
    } else {
      setFormData({ id: null, nome: '', categoria: '', fornecedor: '', codigoBarras: Date.now().toString().substring(0, 12), quantidade: 0, quantidadeMinima: 5, valorCompra: 0, valorVenda: 0, localizacao: '', unidade: 'UN' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    api.post('/estoque', formData).then(() => {
      carregarProdutos();
      setIsModalOpen(false);
    }).catch(() => {
      // Local fallback
      if (formData.id) {
        setProdutos((prev) => prev.map((p) => (p.id === formData.id ? { ...formData } : p)));
      } else {
        setProdutos((prev) => [...prev, { ...formData, id: Date.now(), estoqueBaixo: false }]);
      }
      setIsModalOpen(false);
    });
  };

  const handleSaveMovimentacao = (e) => {
    e.preventDefault();
    api.post('/estoque/movimentar', movData).then(() => {
      carregarProdutos();
      setIsMovModalOpen(false);
    }).catch(() => {
      setProdutos((prev) => prev.map((p) => {
        if (p.id === movData.produtoId) {
          const novaQtd = movData.tipo === 'ENTRADA' ? p.quantidade + parseFloat(movData.quantidade) : p.quantidade - parseFloat(movData.quantidade);
          return { ...p, quantidade: Math.max(novaQtd, 0) };
        }
        return p;
      }));
      setIsMovModalOpen(false);
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este item do estoque?')) {
      api.delete(`/estoque/${id}`).then(() => carregarProdutos()).catch(() => {
        setProdutos((prev) => prev.filter((p) => p.id !== id));
      });
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Controle de Estoque & Insumos</h1>
          <p className="page-subtitle">Alertas de estoque mínimo, código de barras e baixa automática</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn btn-primary">
          <Plus size={18} /> Cadastrar Produto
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
            placeholder="Pesquisar por produto, categoria ou código de barras..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </div>

      {/* Table Products */}
      <div className="card">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Código Barras</th>
                <th>Item / Insumo</th>
                <th>Categoria</th>
                <th>Quantidade Em Estoque</th>
                <th>Mínimo</th>
                <th>Vlr. Compra</th>
                <th>Vlr. Venda</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((p) => (
                <tr key={p.id}>
                  <td>
                    <span style={{ fontFamily: 'monospace', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Barcode size={16} /> {p.codigoBarras || 'N/A'}
                    </span>
                  </td>
                  <td style={{ fontWeight: 700 }}>
                    {p.nome}
                    {p.estoqueBaixo && (
                      <span className="badge badge-danger" style={{ marginLeft: '0.5rem' }}>
                        <AlertTriangle size={10} /> ESTOQUE BAIXO
                      </span>
                    )}
                  </td>
                  <td>{p.categoria}</td>
                  <td style={{ fontWeight: 800, fontSize: '1rem', color: p.estoqueBaixo ? 'var(--danger)' : 'var(--text-primary)' }}>
                    {p.quantidade} {p.unidade}
                  </td>
                  <td>{p.quantidadeMinima} {p.unidade}</td>
                  <td>R$ {parseFloat(p.valorCompra).toFixed(2)}</td>
                  <td style={{ fontWeight: 700, color: 'var(--success)' }}>R$ {parseFloat(p.valorVenda).toFixed(2)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        onClick={() => {
                          setMovData({ produtoId: p.id, tipo: 'ENTRADA', quantidade: 10, motivo: 'Entrada de fornecedor' });
                          setSelectedProduto(p);
                          setIsMovModalOpen(true);
                        }}
                        className="btn btn-sm btn-secondary"
                      >
                        Movimentar
                      </button>
                      <button onClick={() => handleDelete(p.id)} title="Excluir do Estoque" className="btn btn-sm btn-danger">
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

      {/* Modal Cadastro de Produto */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={formData.id ? 'Editar Produto' : 'Cadastrar Novo Insumo'}>
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Nome do Produto / Material *</label>
            <input type="text" className="form-input" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Categoria *</label>
              <input type="text" className="form-input" placeholder="Lonas, Papeis, Tintas..." value={formData.categoria} onChange={(e) => setFormData({ ...formData, categoria: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Código de Barras</label>
              <input type="text" className="form-input" value={formData.codigoBarras} onChange={(e) => setFormData({ ...formData, codigoBarras: e.target.value })} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Qtd Inicial *</label>
              <input type="number" step="0.01" className="form-input" value={formData.quantidade} onChange={(e) => setFormData({ ...formData, quantidade: parseFloat(e.target.value) })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Qtd Mínima (Alerta) *</label>
              <input type="number" step="0.01" className="form-input" value={formData.quantidadeMinima} onChange={(e) => setFormData({ ...formData, quantidadeMinima: parseFloat(e.target.value) })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Unidade</label>
              <select className="form-select" value={formData.unidade} onChange={(e) => setFormData({ ...formData, unidade: e.target.value })}>
                <option value="UN">Unidade (UN)</option>
                <option value="M2">Metro Quadrado (M²)</option>
                <option value="PCT">Pacote (PCT)</option>
                <option value="LITRO">Litro (L)</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Valor de Compra (R$)</label>
              <input type="number" step="0.01" className="form-input" value={formData.valorCompra} onChange={(e) => setFormData({ ...formData, valorCompra: parseFloat(e.target.value) })} />
            </div>
            <div className="form-group">
              <label className="form-label">Valor de Venda (R$)</label>
              <input type="number" step="0.01" className="form-input" value={formData.valorVenda} onChange={(e) => setFormData({ ...formData, valorVenda: parseFloat(e.target.value) })} />
            </div>
          </div>

          <div className="modal-footer" style={{ padding: 0, marginTop: '1.5rem' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">Cancelar</button>
            <button type="submit" className="btn btn-primary">Salvar no Estoque</button>
          </div>
        </form>
      </Modal>

      {/* Modal Movimentação */}
      <Modal isOpen={isMovModalOpen} onClose={() => setIsMovModalOpen(false)} title={`Movimentação de Estoque - ${selectedProduto?.nome}`}>
        <form onSubmit={handleSaveMovimentacao}>
          <div className="form-group">
            <label className="form-label">Tipo de Movimento</label>
            <select className="form-select" value={movData.tipo} onChange={(e) => setMovData({ ...movData, tipo: e.target.value })}>
              <option value="ENTRADA">Entrada (Compra/Fornecedor)</option>
              <option value="SAIDA_MANUAL">Saída Manual (Perda/Ajuste)</option>
              <option value="AJUSTE">Ajuste de Saldo</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Quantidade</label>
            <input type="number" step="0.01" className="form-input" value={movData.quantidade} onChange={(e) => setMovData({ ...movData, quantidade: parseFloat(e.target.value) })} required />
          </div>

          <div className="form-group">
            <label className="form-label">Motivo / Observação</label>
            <input type="text" className="form-input" placeholder="Ex: Nota Fiscal 1234, avaria, teste" value={movData.motivo} onChange={(e) => setMovData({ ...movData, motivo: e.target.value })} />
          </div>

          <div className="modal-footer" style={{ padding: 0, marginTop: '1.5rem' }}>
            <button type="button" onClick={() => setIsMovModalOpen(false)} className="btn btn-secondary">Cancelar</button>
            <button type="submit" className="btn btn-primary">Confirmar Movimento</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
