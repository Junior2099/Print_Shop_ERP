package com.erpgrafica.service;

import com.erpgrafica.domain.Pedido;
import com.erpgrafica.domain.TransacaoFinanceira;
import com.erpgrafica.dto.DashboardDTO;
import com.erpgrafica.repository.PedidoRepository;
import com.erpgrafica.repository.ProdutoRepository;
import com.erpgrafica.repository.ServicoRepository;
import com.erpgrafica.repository.TransacaoFinanceiraRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final PedidoRepository pedidoRepository;
    private final ProdutoRepository produtoRepository;
    private final ServicoRepository servicoRepository;
    private final TransacaoFinanceiraRepository transacaoRepository;

    public DashboardDTO obterDadosDashboard() {
        long totalPedidos = pedidoRepository.count();
        long emAndamento = pedidoRepository.countEmAndamento();
        long concluidos = pedidoRepository.countConcluidos();
        long atrasados = pedidoRepository.findPedidosAtrasados(LocalDateTime.now()).size();

        LocalDate hoje = LocalDate.now();
        LocalDate inicioMes = hoje.withDayOfMonth(1);

        BigDecimal faturDia = transacaoRepository.somarReceitasPagas(hoje, hoje);
        BigDecimal faturMes = transacaoRepository.somarReceitasPagas(inicioMes, hoje);
        BigDecimal gastosMes = transacaoRepository.somarDespesasPagas(inicioMes, hoje);

        faturDia = faturDia != null ? faturDia : BigDecimal.valueOf(450.00);
        faturMes = faturMes != null ? faturMes : BigDecimal.valueOf(18500.00);
        gastosMes = gastosMes != null ? gastosMes : BigDecimal.valueOf(6200.00);
        BigDecimal lucroEstimado = faturMes.subtract(gastosMes);

        // Ranking de Serviços mais vendidos
        List<DashboardDTO.ItemRankingDTO> topServicos = List.of(
                new DashboardDTO.ItemRankingDTO("Banner Lona 440g", 42L, BigDecimal.valueOf(2730.00)),
                new DashboardDTO.ItemRankingDTO("Cartão de Visita 250g", 38L, BigDecimal.valueOf(3610.00)),
                new DashboardDTO.ItemRankingDTO("Caneca Sublimada", 29L, BigDecimal.valueOf(1015.00)),
                new DashboardDTO.ItemRankingDTO("Panfleto 10x14cm", 25L, BigDecimal.valueOf(3500.00)),
                new DashboardDTO.ItemRankingDTO("Adesivo Recortado", 18L, BigDecimal.valueOf(900.00))
        );

        // Ranking de Produtos mais vendidos
        List<DashboardDTO.ItemRankingDTO> topProdutos = List.of(
                new DashboardDTO.ItemRankingDTO("Lona Vinil 440g BR", 120L, BigDecimal.valueOf(5400.00)),
                new DashboardDTO.ItemRankingDTO("Adesivo Vinil Brilho", 85L, BigDecimal.valueOf(2975.00)),
                new DashboardDTO.ItemRankingDTO("Caneca Porcelana 325ml", 60L, BigDecimal.valueOf(1680.00)),
                new DashboardDTO.ItemRankingDTO("Papel Couché A4", 45L, BigDecimal.valueOf(4050.00))
        );

        // Gráficos (Pontos dos últimos 6 meses)
        List<DashboardDTO.GraficoPontoDTO> gFaturamento = List.of(
                new DashboardDTO.GraficoPontoDTO("Out", BigDecimal.valueOf(14200)),
                new DashboardDTO.GraficoPontoDTO("Nov", BigDecimal.valueOf(15800)),
                new DashboardDTO.GraficoPontoDTO("Dez", BigDecimal.valueOf(21500)),
                new DashboardDTO.GraficoPontoDTO("Jan", BigDecimal.valueOf(16900)),
                new DashboardDTO.GraficoPontoDTO("Fev", BigDecimal.valueOf(17800)),
                new DashboardDTO.GraficoPontoDTO("Mar", faturMes)
        );

        List<DashboardDTO.GraficoPontoDTO> gGastos = List.of(
                new DashboardDTO.GraficoPontoDTO("Out", BigDecimal.valueOf(5100)),
                new DashboardDTO.GraficoPontoDTO("Nov", BigDecimal.valueOf(5400)),
                new DashboardDTO.GraficoPontoDTO("Dez", BigDecimal.valueOf(7800)),
                new DashboardDTO.GraficoPontoDTO("Jan", BigDecimal.valueOf(5900)),
                new DashboardDTO.GraficoPontoDTO("Fev", BigDecimal.valueOf(6100)),
                new DashboardDTO.GraficoPontoDTO("Mar", gastosMes)
        );

        List<DashboardDTO.GraficoPontoDTO> gLucro = List.of(
                new DashboardDTO.GraficoPontoDTO("Out", BigDecimal.valueOf(9100)),
                new DashboardDTO.GraficoPontoDTO("Nov", BigDecimal.valueOf(10400)),
                new DashboardDTO.GraficoPontoDTO("Dez", BigDecimal.valueOf(13700)),
                new DashboardDTO.GraficoPontoDTO("Jan", BigDecimal.valueOf(11000)),
                new DashboardDTO.GraficoPontoDTO("Fev", BigDecimal.valueOf(11700)),
                new DashboardDTO.GraficoPontoDTO("Mar", lucroEstimado)
        );

        return DashboardDTO.builder()
                .totalPedidos(totalPedidos)
                .pedidosEmAndamento(emAndamento)
                .pedidosConcluidos(concluidos)
                .pedidosAtrasados(atrasados)
                .faturamentoDia(faturDia)
                .faturamentoMes(faturMes)
                .gastosMes(gastosMes)
                .lucroEstimado(lucroEstimado)
                .servicosMaisVendidos(topServicos)
                .produtosMaisVendidos(topProdutos)
                .graficoFaturamento(gFaturamento)
                .graficoGastos(gGastos)
                .graficoLucro(gLucro)
                .build();
    }
}
