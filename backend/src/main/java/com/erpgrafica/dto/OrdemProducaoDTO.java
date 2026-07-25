package com.erpgrafica.dto;

import com.erpgrafica.domain.OrdemProducao;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrdemProducaoDTO {
    private Long id;
    private String numeroOp;
    private Long pedidoId;
    private String numeroPedido;
    private String clienteNome;
    private String servicoNome;
    private Long funcionarioId;
    private String funcionarioNome;

    private LocalDate dataInicio;
    private LocalTime horaInicio;
    private LocalDate dataFinal;
    private LocalTime horaFinal;

    private Integer tempoGastoMinutos;
    private OrdemProducao.StatusOP status;
    private String observacoes;

    private List<OpMaterialDTO> materiaisConsumidos;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class OpMaterialDTO {
        private Long id;
        private Long produtoId;
        private String produtoNome;
        private BigDecimal quantidadeConsumida;
    }
}
