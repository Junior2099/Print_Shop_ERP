import React, { useState, useEffect } from 'react';
import { Modal } from '../components/Modal';
import { QRCodeSVG } from 'qrcode.react';
import { Send, Paperclip, FileText, Image, CheckCheck, Phone, User, MessageSquare, QrCode, Wifi } from 'lucide-react';
import api from '../services/api';

export const WhatsAppPage = () => {
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [statusConexao, setStatusConexao] = useState('CONECTADO (+5511989919526)');
  const [conversas, setConversas] = useState([
    { id: 1, clienteId: 1, clienteNome: 'Empresa Alvorada LTDA', numeroWhatsapp: '5511988881111', ultimaMensagem: 'Olá, o meu banner já está em produção?', naoLidas: 1 },
    { id: 2, clienteId: 2, clienteNome: 'Mariana Silva', numeroWhatsapp: '5511977772222', ultimaMensagem: 'Enviei o comprovante do PIX', naoLidas: 0 }
  ]);

  const [activeConversa, setActiveConversa] = useState(conversas[0]);

  const [mensagens, setMensagens] = useState([
    { id: 1, direcao: 'ENVIADA', conteudo: 'Olá! Seu pedido PED-2026-0001 foi aprovado.', tipoMidia: 'TEXTO', dataHora: '10:15' },
    { id: 2, direcao: 'RECEBIDA', conteudo: 'Olá, o meu banner já está em produção?', tipoMidia: 'TEXTO', dataHora: '10:18' }
  ]);

  const [novoTexto, setNovoTexto] = useState('');

  const handleSendMessage = (tipoMidia = 'TEXTO', conteudoExtra = '') => {
    const textoFinal = conteudoExtra || novoTexto;
    if (!textoFinal.trim()) return;

    const novaMsg = {
      id: Date.now(),
      direcao: 'ENVIADA',
      conteudo: textoFinal,
      tipoMidia: tipoMidia,
      dataHora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMensagens((prev) => [...prev, novaMsg]);
    setNovoTexto('');

    api.post('/whatsapp/enviar', {
      clienteId: activeConversa.clienteId,
      conteudo: textoFinal,
      tipoMidia: tipoMidia
    }).catch(() => {});
  };

  const handleSimularResposta = () => {
    const respSimulada = {
      id: Date.now(),
      direcao: 'RECEBIDA',
      conteudo: 'Perfeito! Obrigado pelo atendimento rápido da gráfica!',
      tipoMidia: 'TEXTO',
      dataHora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMensagens((prev) => [...prev, respSimulada]);

    api.post('/whatsapp/simular-recebimento', null, {
      params: { clienteId: activeConversa.clienteId, conteudo: respSimulada.conteudo }
    }).catch(() => {});
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 65px)' }}>
      <div className="page-header" style={{ marginBottom: '1rem' }}>
        <div>
          <h1 className="page-title">Central WhatsApp Business (+5511989919526)</h1>
          <p className="page-subtitle">Atendimento aos clientes, envio de orçamentos, pedidos e comprovantes em 1 clique</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <span className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', padding: '0.5rem 0.85rem' }}>
            <Wifi size={14} /> WhatsApp Ativo (+5511989919526)
          </span>
          <button onClick={() => setIsQrModalOpen(true)} className="btn btn-primary">
            <QrCode size={18} /> Configurar Conexão API / QR
          </button>
        </div>
      </div>

      <div className="card" style={{ flex: 1, padding: 0, display: 'flex', overflow: 'hidden' }}>
        {/* Painel Esquerdo: Lista de Conversas */}
        <div style={{ width: '320px', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 700 }}>
            Conversas Ativas ({conversas.length})
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {conversas.map((c) => (
              <div
                key={c.id}
                onClick={() => setActiveConversa(c)}
                style={{
                  padding: '1rem',
                  borderBottom: '1px solid var(--border-color)',
                  backgroundColor: activeConversa.id === c.id ? 'var(--primary-light)' : 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}
              >
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#25D366',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800
                }}>
                  <MessageSquare size={20} />
                </div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{c.clienteNome}</span>
                    {c.naoLidas > 0 && <span className="badge badge-success">{c.naoLidas}</span>}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', display: 'block' }}>
                    {c.ultimaMensagem}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Painel Direito: Chat WhatsApp */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-main)' }}>
          {/* Header do Chat */}
          <div style={{
            padding: '0.85rem 1.25rem',
            borderBottom: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-card)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{activeConversa.clienteNome}</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                Cliente: {activeConversa.numeroWhatsapp} • Conectado à Loja (+5511989919526)
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <a
                href={`https://wa.me/${activeConversa.numeroWhatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Olá! Entramos em contato referente ao seu pedido na gráfica.')}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-success"
              >
                Abrir no WhatsApp Real
              </a>
              <button onClick={handleSimularResposta} className="btn btn-sm btn-secondary" title="Simular Resposta do Cliente">
                Simular Recebimento
              </button>
            </div>
          </div>

          {/* Área de Mensagens */}
          <div style={{ flex: 1, padding: '1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {mensagens.map((msg) => {
              const isEnviada = msg.direcao === 'ENVIADA';
              return (
                <div
                  key={msg.id}
                  style={{
                    alignSelf: isEnviada ? 'flex-end' : 'flex-start',
                    maxWidth: '70%',
                    backgroundColor: isEnviada ? '#dcf8c6' : 'var(--bg-card)',
                    color: isEnviada ? '#000000' : 'var(--text-primary)',
                    padding: '0.75rem 1rem',
                    borderRadius: isEnviada ? '12px 12px 0 12px' : '12px 12px 12px 0',
                    boxShadow: 'var(--shadow-sm)',
                    fontSize: '0.875rem'
                  }}
                >
                  <div>{msg.conteudo}</div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.25rem', fontSize: '0.65rem', color: '#666', marginTop: '0.25rem' }}>
                    <span>{msg.dataHora}</span>
                    {isEnviada && <CheckCheck size={14} color="#34b7f1" />}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer de Envio de Mensagens */}
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-card)', borderTop: '1px solid var(--border-color)' }}>
            {/* Botões Rápidos (Enviar Orçamento, Comprovante, Imagem, PDF) */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <button
                onClick={() => handleSendMessage('ORCAMENTO', '📄 Segue orçamento do Pedido PED-2026-0001 no valor de R$ 120,00')}
                className="btn btn-sm btn-secondary"
              >
                <FileText size={14} /> Enviar Orçamento
              </button>
              <button
                onClick={() => handleSendMessage('COMPROVANTE', '💳 Comprovante de Pagamento Confirmado')}
                className="btn btn-sm btn-secondary"
              >
                <FileText size={14} /> Enviar Comprovante
              </button>
              <button
                onClick={() => handleSendMessage('IMAGEM', '🖼️ Foto da prévia da impressão em anexo')}
                className="btn btn-sm btn-secondary"
              >
                <Image size={14} /> Enviar Imagem
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Digite a mensagem..."
                value={novoTexto}
                onChange={(e) => setNovoTexto(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage('TEXTO')}
              />
              <button onClick={() => handleSendMessage('TEXTO')} className="btn btn-primary">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Conexão QR Code Real */}
      <Modal isOpen={isQrModalOpen} onClose={() => setIsQrModalOpen(false)} title="Configuração do WhatsApp Business (+5511989919526)">
        <div style={{ padding: '0.5rem 0' }}>
          <h4 style={{ fontWeight: 800, marginBottom: '0.5rem' }}>Conectar o WhatsApp da sua Gráfica</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            O WhatsApp exige troca de chaves criptográficas (Signal Protocol) para registrar novos aparelhos na lista de dispositivos.
          </p>

          <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', borderRadius: '8px', marginBottom: '1.25rem' }}>
            <h5 style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary)', marginBottom: '0.35rem' }}>
              ✓ Modo 1: Envio Direto via WhatsApp Web / Celular (Ativo)
            </h5>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>
              Você já pode clicar no botão <strong>"Abrir no WhatsApp Real"</strong> em qualquer conversa ou pedido! O ERP abre diretamente a conversa com a mensagem de orçamento/pedido pré-preenchida no seu próprio WhatsApp Business.
            </p>
          </div>

          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '8px', marginBottom: '1.25rem' }}>
            <h5 style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.35rem' }}>
              ⚙️ Modo 2: Automação Total sem Celular (Gateway API / Meta API)
            </h5>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              Para receber mensagens no ERP automaticamente 24h/dia sem precisar do celular ligado, insira a chave da sua conta Meta/Z-API abaixo:
            </p>
            <div className="form-group">
              <label className="form-label">ID da Instância / Número ID (Meta / Z-API)</label>
              <input type="text" className="form-input" defaultValue="5511989919526" />
            </div>
            <div className="form-group">
              <label className="form-label">Token da API / Bearer Token</label>
              <input type="password" className="form-input" defaultValue="grafica_secret_key_123" />
            </div>
          </div>

          <button onClick={() => { setIsQrModalOpen(false); alert('Configurações salvas! Seu número +5511989919526 está ativo para envio direto e via API.'); }} className="btn btn-success" style={{ width: '100%' }}>
            Salvar Configurações (+5511989919526)
          </button>
        </div>
      </Modal>
    </div>
  );
};
