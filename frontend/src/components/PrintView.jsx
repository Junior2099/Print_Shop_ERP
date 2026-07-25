import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

export const PrintView = ({ type, data, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ padding: '1rem' }}>
      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }} className="no-print">
        <button onClick={handlePrint} className="btn btn-primary">
          Imprimir Agora
        </button>
        <button onClick={onClose} className="btn btn-secondary">
          Fechar
        </button>
      </div>

      <div id="printable-area" style={{
        backgroundColor: '#ffffff',
        color: '#000000',
        padding: '2rem',
        borderRadius: '8px',
        border: '1px solid #ccc',
        fontFamily: 'sans-serif'
      }}>
        {/* Header da Gráfica */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #000', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>GRÁFICA RÁPIDA EXPRESS</h2>
            <p style={{ fontSize: '0.85rem' }}>Rua das Gráficas, 100 - Centro - São Paulo/SP</p>
            <p style={{ fontSize: '0.85rem' }}>WhatsApp: (11) 99999-0000 | CNPJ: 00.000.000/0001-00</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h3 style={{ fontSize: '1.2rem', textTransform: 'uppercase' }}>
              {type === 'ORCAMENTO' ? 'ORÇAMENTO' : type === 'OP' ? 'ORDEM DE PRODUÇÃO' : type === 'ETIQUETA' ? 'ETIQUETA DE PEDIDO' : 'RECIBO DE PAGAMENTO'}
            </h3>
            <p style={{ fontSize: '1rem', fontWeight: 700 }}>Nº: {data?.numeroPedido || data?.numeroOp || '001'}</p>
            <p style={{ fontSize: '0.85rem' }}>Data: {new Date().toLocaleDateString('pt-BR')}</p>
          </div>
        </div>

        {/* Cliente Info */}
        <div style={{ marginBottom: '1.5rem', backgroundColor: '#f8f9fa', padding: '1rem', borderRadius: '4px' }}>
          <p><strong>Cliente:</strong> {data?.clienteNome || 'Mariana Silva'}</p>
          <p><strong>Telefone / WhatsApp:</strong> {data?.clienteWhatsapp || '(11) 98888-1111'}</p>
          <p><strong>Responsável Operacional:</strong> {data?.funcionarioNome || 'Carlos Gerente'}</p>
        </div>

        {/* Itens */}
        {type !== 'ETIQUETA' && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem' }}>
            <thead>
              <tr style={{ backgroundColor: '#e9ecef', borderBottom: '1px solid #000' }}>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Item / Serviço</th>
                <th style={{ padding: '0.5rem', textAlign: 'center' }}>Qtd</th>
                <th style={{ padding: '0.5rem', textAlign: 'right' }}>Valor Unit.</th>
                <th style={{ padding: '0.5rem', textAlign: 'right' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '0.5rem', borderBottom: '1px solid #ddd' }}>
                  {data?.servicoNome || 'Banner Lona 440g 2x1m'}
                </td>
                <td style={{ padding: '0.5rem', textAlign: 'center', borderBottom: '1px solid #ddd' }}>1</td>
                <td style={{ padding: '0.5rem', textAlign: 'right', borderBottom: '1px solid #ddd' }}>R$ 130,00</td>
                <td style={{ padding: '0.5rem', textAlign: 'right', borderBottom: '1px solid #ddd' }}>R$ 130,00</td>
              </tr>
            </tbody>
          </table>
        )}

        {/* Total ou Detalhes da OP */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <QRCodeSVG value={data?.qrcodeToken || 'PED-2026-0001'} size={80} />
            <span style={{ fontSize: '0.7rem', marginTop: '0.2rem' }}>Acompanhar online</span>
          </div>

          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '1.2rem', fontWeight: 800 }}>
              VALOR TOTAL: R$ {data?.valorFinal || '130,00'}
            </p>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>Forma de Pagamento: PIX / Dinheiro</p>
          </div>
        </div>

        {/* Assinatura */}
        <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          <div style={{ borderTop: '1px solid #000', width: '200px', paddingTop: '0.5rem', fontSize: '0.85rem' }}>
            Assinatura do Cliente
          </div>
          <div style={{ borderTop: '1px solid #000', width: '200px', paddingTop: '0.5rem', fontSize: '0.85rem' }}>
            Gráfica Rápida Express
          </div>
        </div>
      </div>
    </div>
  );
};
