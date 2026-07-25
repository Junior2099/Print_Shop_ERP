import React, { useState, useEffect } from 'react';
import { StatCard } from '../components/StatCard';
import { ShoppingBag, Clock, CheckCircle2, AlertCircle, DollarSign, TrendingUp, TrendingDown, PieChart } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import api from '../services/api';

export const DashboardPage = () => {
  const [data, setData] = useState({
    totalPedidos: 148,
    pedidosEmAndamento: 12,
    pedidosConcluidos: 132,
    pedidosAtrasados: 4,
    faturamentoDia: 450.00,
    faturamentoMes: 18500.00,
    gastosMes: 6200.00,
    lucroEstimado: 12300.00,
    servicosMaisVendidos: [
      { nome: 'Banner Lona 440g', quantidade: 42, valorTotal: 2730.00 },
      { nome: 'Cartão de Visita 250g', quantidade: 38, valorTotal: 3610.00 },
      { nome: 'Caneca Sublimada', quantidade: 29, valorTotal: 1015.00 },
      { nome: 'Panfleto 10x14cm', quantidade: 25, valorTotal: 3500.00 },
      { nome: 'Adesivo Recortado', quantidade: 18, valorTotal: 900.00 }
    ],
    produtosMaisVendidos: [
      { nome: 'Lona Vinil 440g BR', quantidade: 120, valorTotal: 5400.00 },
      { nome: 'Adesivo Vinil Brilho', quantidade: 85, valorTotal: 2975.00 },
      { nome: 'Caneca Porcelana 325ml', quantidade: 60, valorTotal: 1680.00 },
      { nome: 'Papel Couché A4', quantidade: 45, valorTotal: 4050.00 }
    ],
    graficoFaturamento: [
      { label: 'Out', valor: 14200 },
      { label: 'Nov', valor: 15800 },
      { label: 'Dez', valor: 21500 },
      { label: 'Jan', valor: 16900 },
      { label: 'Fev', valor: 17800 },
      { label: 'Mar', valor: 18500 }
    ],
    graficoGastos: [
      { label: 'Out', valor: 5100 },
      { label: 'Nov', valor: 5400 },
      { label: 'Dez', valor: 7800 },
      { label: 'Jan', valor: 5900 },
      { label: 'Fev', valor: 6100 },
      { label: 'Mar', valor: 6200 }
    ]
  });

  useEffect(() => {
    api.get('/dashboard').then((res) => {
      if (res.data) setData(res.data);
    }).catch(() => {});
  }, []);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard em Tempo Real</h1>
          <p className="page-subtitle">Visão geral do desempenho financeiro, operacional e comercial da gráfica</p>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid-cols-4" style={{ marginBottom: '1.5rem' }}>
        <StatCard title="Total de Pedidos" value={data.totalPedidos} icon={ShoppingBag} color="var(--primary)" />
        <StatCard title="Pedidos em Andamento" value={data.pedidosEmAndamento} icon={Clock} color="var(--warning)" />
        <StatCard title="Pedidos Concluídos" value={data.pedidosConcluidos} icon={CheckCircle2} color="var(--success)" />
        <StatCard title="Pedidos Atrasados" value={data.pedidosAtrasados} icon={AlertCircle} color="var(--danger)" />
      </div>

      <div className="grid-cols-4" style={{ marginBottom: '1.75rem' }}>
        <StatCard title="Faturamento do Dia" value={`R$ ${data.faturamentoDia.toFixed(2)}`} icon={DollarSign} color="var(--info)" />
        <StatCard title="Faturamento do Mês" value={`R$ ${data.faturamentoMes.toFixed(2)}`} icon={TrendingUp} color="var(--success)" />
        <StatCard title="Gastos do Mês" value={`R$ ${data.gastosMes.toFixed(2)}`} icon={TrendingDown} color="var(--danger)" />
        <StatCard title="Lucro Estimado" value={`R$ ${data.lucroEstimado.toFixed(2)}`} icon={PieChart} color="var(--primary)" />
      </div>

      {/* Gráficos de Faturamento & Despesas */}
      <div className="grid-cols-2" style={{ marginBottom: '1.75rem' }}>
        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Gráfico de Faturamento & Gastos (R$)</h3>
          <div style={{ width: '100%', height: '260px' }}>
            <ResponsiveContainer>
              <AreaChart data={data.graficoFaturamento}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="valor" name="Faturamento (R$)" stroke="var(--primary)" fill="var(--primary-light)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Serviços Mais Vendidos</h3>
          <div style={{ width: '100%', height: '260px' }}>
            <ResponsiveContainer>
              <BarChart data={data.servicosMaisVendidos}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="nome" stroke="var(--text-muted)" fontSize={10} interval={0} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip />
                <Bar dataKey="quantidade" name="Unidades Vendidas" fill="var(--success)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tabelas de Top Itens */}
      <div className="grid-cols-2">
        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.85rem' }}>Top 5 Serviços com Maior Demanda</h3>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Serviço</th>
                  <th>Quantidade</th>
                  <th>Faturamento Total</th>
                </tr>
              </thead>
              <tbody>
                {data.servicosMaisVendidos.map((item, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{item.nome}</td>
                    <td><span className="badge badge-primary">{item.quantidade} un</span></td>
                    <td style={{ fontWeight: 700, color: 'var(--success)' }}>R$ {item.valorTotal.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.85rem' }}>Top Produtos / Insumos Mais Consumidos</h3>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Produto Insumo</th>
                  <th>Consumo</th>
                  <th>Valor Total</th>
                </tr>
              </thead>
              <tbody>
                {data.produtosMaisVendidos.map((item, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{item.nome}</td>
                    <td><span className="badge badge-info">{item.quantidade} m²/un</span></td>
                    <td style={{ fontWeight: 700 }}>R$ {item.valorTotal.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
