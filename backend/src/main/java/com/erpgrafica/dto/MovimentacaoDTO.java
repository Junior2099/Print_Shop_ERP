package com.erpgrafica.dto;

import com.erpgrafica.domain.MovimentacaoEstoque;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MovimentacaoDTO {
    private Long id;

    @NotNull(message = "ID do produto é obrigatório")
    private Long produtoId;
    private String nomeProduto;

    @NotNull(message = "Tipo da movimentação é obrigatório")
    private MovimentacaoEstoque.TipoMovimentacao tipo;

    @NotNull(message = "Quantidade é obrigatória")
    private BigDecimal quantidade;

    private BigDecimal quantidadeAnterior;
    private BigDecimal quantidadeNova;
    private String motivo;
    private String usuarioNome;
    private LocalDateTime dataHora;
}
