package com.erpgrafica.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ServicoDTO {
    private Long id;

    @NotBlank(message = "Nome do serviço é obrigatório")
    private String nome;

    private String descricao;

    @NotNull(message = "Preço é obrigatório")
    private BigDecimal preco;

    private Integer tempoMedioMinutos;

    @NotBlank(message = "Categoria é obrigatória")
    private String categoria;

    private Boolean ativo;

    private List<ServicoInsumoDTO> materiaisUtilizados;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ServicoInsumoDTO {
        private Long id;
        private Long produtoId;
        private String produtoNome;
        private BigDecimal quantidadeUsada;
    }
}
