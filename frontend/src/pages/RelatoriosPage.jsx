import React, { useState } from 'react';
import { PrintView } from '../components/PrintView';
import { FileText, Download, Printer, HardDrive, FileSpreadsheet } from 'lucide-react';
import api from '../services/api';

export const RelatoriosPage = () => {
  const [selectedPrintType, setSelectedPrintType] = useState(null);

  const handleExport = (modulo, formato) => {
    api.get(`/relatorios/exportar/${modulo}/${formato}`, { responseType: 'blob' })
      .then((response) => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        const extension = formato === 'excel' ? 'xlsx' : formato;
        link.setAttribute('download', `relatorio-${modulo}.${extension}`);
        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch((err) => {
        alert('Erro ao gerar relatório. Verifique suas permissões.');
      });
  };

  const handleDownloadBackup = () => {
    api.get('/backup/download', { responseType: 'blob' })
      .then((response) => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'backup_erp_grafica.sql');
        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch((err) => {
        alert('Erro ao baixar backup. Apenas administradores podem baixar.');
      });
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Central de Relatórios & Impressão</h1>
          <p className="page-subtitle">Exportação em PDF, Excel (XLSX), CSV e modelos de impressão gráfica</p>
        </div>
      </div>

      {/* Relatórios para Exportação */}
      <div className="grid-cols-2" style={{ marginBottom: '1.75rem' }}>
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={20} color="var(--primary)" /> Relatórios em PDF & Excel
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            Exporte listagens completas para acompanhamento gerencial e contabilidade.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {['clientes', 'pedidos', 'financeiro', 'estoque', 'servicos'].map((modulo) => (
              <div key={modulo} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.65rem', backgroundColor: 'var(--bg-main)', borderRadius: '6px' }}>
                <span style={{ fontWeight: 700, textTransform: 'capitalize' }}>Relatório de {modulo}</span>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button onClick={() => handleExport(modulo, 'pdf')} className="btn btn-sm btn-danger">
                    <FileText size={14} /> PDF
                  </button>
                  <button onClick={() => handleExport(modulo, 'excel')} className="btn btn-sm btn-success">
                    <FileSpreadsheet size={14} /> Excel
                  </button>
                  <button onClick={() => handleExport(modulo, 'csv')} className="btn btn-sm btn-secondary">
                    <Download size={14} /> CSV
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Central de Impressão */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Printer size={20} color="var(--success)" /> Modelos de Impressão
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            Gerar visualização e enviar para impressora térmica ou convencional.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <button onClick={() => setSelectedPrintType('ORCAMENTO')} className="btn btn-secondary" style={{ padding: '0.85rem' }}>
              <Printer size={18} /> Orçamento
            </button>
            <button onClick={() => setSelectedPrintType('PEDIDO')} className="btn btn-secondary" style={{ padding: '0.85rem' }}>
              <Printer size={18} /> Pedido
            </button>
            <button onClick={() => setSelectedPrintType('OP')} className="btn btn-secondary" style={{ padding: '0.85rem' }}>
              <Printer size={18} /> Ordem de Produção
            </button>
            <button onClick={() => setSelectedPrintType('ETIQUETA')} className="btn btn-secondary" style={{ padding: '0.85rem' }}>
              <Printer size={18} /> Etiqueta Produto
            </button>
            <button onClick={() => setSelectedPrintType('RECIBO')} className="btn btn-secondary" style={{ padding: '0.85rem' }}>
              <Printer size={18} /> Recibo / Cupom
            </button>
          </div>

          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.5rem' }}>Backup Automático</h4>
            <button onClick={handleDownloadBackup} className="btn btn-primary" style={{ width: '100%' }}>
              <HardDrive size={18} /> Gerar e Baixar Backup SQL (.sql)
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Impressão */}
      {selectedPrintType && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 1100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ backgroundColor: '#fff', borderRadius: '12px', width: '90%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto' }}>
            <PrintView type={selectedPrintType} onClose={() => setSelectedPrintType(null)} />
          </div>
        </div>
      )}
    </div>
  );
};
