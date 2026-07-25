package com.erpgrafica.dto;

import com.erpgrafica.domain.TransacaoFinanceira;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FinanceiroDTO {
    private Long id;

    @NotBlank(message = "Descrição é obrigatória")
    private String descricao;

    @NotNull(message = "Tipo é obrigatório (RECEITA ou DESPESA)")
    private TransacaoFinanceira.TipoTransacao tipo;

    private Long categoriaId;
    private String categoriaNome;

    private Long pedidoId;

    @NotNull(message = "Valor é obrigatório")
    private BigDecimal valor;

    @NotNull(message = "Forma de pagamento é obrigatória")
    private TransacaoFinanceira.FormaPagamento formaPagamento;

    private Boolean parcelado;
    private Integer numeroParcelas;
    private Integer parcelaAtual;

    @NotNull(message = "Data de vencimento é obrigatória")
    private LocalDate dataVencimento;

    private LocalDate dataPagamento;
    private TransacaoFinanceira.StatusTransacao status;
    private String observacoes;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ResumoFinanceiroDTO {
        private BigDecimal faturamentoDia;
        private BigDecimal faturamentoMes;
        private BigDecimal gastosMes;
        private BigDecimal lucroEstimado;
        private BigDecimal contasAPagar;
        private BigDecimal contasAReceber;
    }
}
