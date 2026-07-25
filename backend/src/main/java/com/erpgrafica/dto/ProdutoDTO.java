package com.erpgrafica.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProdutoDTO {
    private Long id;

    @NotBlank(message = "O nome do produto é obrigatório")
    private String nome;

    @NotBlank(message = "A categoria é obrigatória")
    private String categoria;

    private String fornecedor;
    private String codigoBarras;

    @NotNull(message = "A quantidade é obrigatória")
    private BigDecimal quantidade;

    @NotNull(message = "A quantidade mínima é obrigatória")
    private BigDecimal quantidadeMinima;

    @NotNull(message = "O valor de compra é obrigatório")
    private BigDecimal valorCompra;

    @NotNull(message = "O valor de venda é obrigatório")
    private BigDecimal valorVenda;

    private String localizacao;
    private String unidade;

    private boolean estoqueBaixo;
    private LocalDateTime criadoEm;
    private LocalDateTime atualizadoEm;
}
