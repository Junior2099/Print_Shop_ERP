package com.erpgrafica.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDTO {

    private long totalPedidos;
    private long pedidosEmAndamento;
    private long pedidosConcluidos;
    private long pedidosAtrasados;

    private BigDecimal faturamentoDia;
    private BigDecimal faturamentoMes;
    private BigDecimal gastosMes;
    private BigDecimal lucroEstimado;

    private List<ItemRankingDTO> servicosMaisVendidos;
    private List<ItemRankingDTO> produtosMaisVendidos;

    private List<GraficoPontoDTO> graficoFaturamento;
    private List<GraficoPontoDTO> graficoGastos;
    private List<GraficoPontoDTO> graficoLucro;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ItemRankingDTO {
        private String nome;
        private Long quantidade;
        private BigDecimal valorTotal;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class GraficoPontoDTO {
        private String label;
        private BigDecimal valor;
    }
}
