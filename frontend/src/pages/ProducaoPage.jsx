import React, { useState } from 'react';
import { Cpu, Play, CheckCircle2, Clock, PackageCheck, AlertCircle } from 'lucide-react';

export const ProducaoPage = () => {
  const [ops, setOps] = useState([
    { id: 1, numeroOp: 'OP-2026-0001', numeroPedido: 'PED-2026-0001', clienteNome: 'Empresa Alvorada LTDA', servicoNome: 'Banner Lona 440g 2x1m', funcionarioNome: 'João Operador', status: 'EM_ANDAMENTO', horaInicio: '09:15', tempoGastoMinutos: 42, materiais: [{ nome: 'Papel Lona Vinil 440g', qtd: '2.0 m²' }] },
    { id: 2, numeroOp: 'OP-2026-0002', numeroPedido: 'PED-2026-0002', clienteNome: 'Mariana Silva', servicoNome: 'Caneca Personalizada Sublimada', funcionarioNome: 'João Operador', status: 'PENDENTE', horaInicio: '-', tempoGastoMinutos: 0, materiais: [{ nome: 'Caneca Porcelana 325ml', qtd: '1 un' }] }
  ]);

  const handleIniciar = (id) => {
    setOps((prev) => prev.map((op) => {
      if (op.id === id) {
        return {
          ...op,
          status: 'EM_ANDAMENTO',
          horaInicio: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return op;
    }));
  };

  const handleConcluir = (id) => {
    setOps((prev) => prev.map((op) => {
      if (op.id === id) {
        return {
          ...op,
          status: 'CONCLUIDO',
          tempoGastoMinutos: 25
        };
      }
      return op;
    }));
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Chão de Fábrica & Ordens de Produção (OP)</h1>
          <p className="page-subtitle">Apontamento de tempo de produção, operador responsável e materiais baixados</p>
        </div>
      </div>

      <div className="grid-cols-2">
        {ops.map((op) => (
          <div key={op.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: 800, fontSize: '1rem' }}>{op.numeroOp} ({op.numeroPedido})</span>
              <span className={`badge badge-${op.status === 'EM_ANDAMENTO' ? 'primary' : op.status === 'CONCLUIDO' ? 'success' : 'warning'}`}>
                {op.status.replace('_', ' ')}
              </span>
            </div>

            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.25rem' }}>{op.servicoNome}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              Cliente: <strong>{op.clienteNome}</strong> | Operador: <strong>{op.funcionarioNome}</strong>
            </p>

            {/* Insumos Consumidos */}
            <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-main)', borderRadius: '6px', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                MATERIAIS CONSUMIDOS / BAIXADOS
              </span>
              {op.materiais.map((m, idx) => (
                <div key={idx} style={{ fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>• {m.nome}</span>
                  <span style={{ fontWeight: 700 }}>{m.qtd}</span>
                </div>
              ))}
            </div>

            {/* Timer & Controls */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Cronômetro:</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Clock size={16} color="var(--primary)" /> {op.tempoGastoMinutos > 0 ? `${op.tempoGastoMinutos} minutos` : 'Aguardando início'}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {op.status === 'PENDENTE' && (
                  <button onClick={() => handleIniciar(op.id)} className="btn btn-primary btn-sm">
                    <Play size={14} /> Iniciar OP
                  </button>
                )}
                {op.status === 'EM_ANDAMENTO' && (
                  <button onClick={() => handleConcluir(op.id)} className="btn btn-success btn-sm">
                    <CheckCircle2 size={14} /> Concluir OP
                  </button>
                )}
                {op.status === 'CONCLUIDO' && (
                  <span className="badge badge-success">FINALIZADO</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
