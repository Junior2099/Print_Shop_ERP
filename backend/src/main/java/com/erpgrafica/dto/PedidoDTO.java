package com.erpgrafica.dto;

import com.erpgrafica.domain.Pedido;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PedidoDTO {
    private Long id;
    private String numeroPedido;

    @NotNull(message = "Cliente é obrigatório")
    private Long clienteId;
    private String clienteNome;
    private String clienteWhatsapp;

    @NotNull(message = "Funcionário responsável é obrigatório")
    private Long funcionarioId;
    private String funcionarioNome;

    private String descricao;
    private Pedido.Urgencia urgencia;
    private LocalDateTime dataEntrada;

    @NotNull(message = "Prazo é obrigatório")
    private LocalDateTime prazo;

    private Pedido.StatusPedido status;

    private BigDecimal valorSubtotal;
    private BigDecimal desconto;
    private BigDecimal valorFinal;
    private String observacoes;
    private String qrcodeToken;

    @NotEmpty(message = "Adicione ao menos um item ao pedido")
    private List<PedidoItemDTO> itens;

    private List<PedidoAnexoDTO> anexos;
    private List<PedidoHistoricoDTO> historicos;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PedidoItemDTO {
        private Long id;
        @NotNull(message = "Serviço é obrigatório")
        private Long servicoId;
        private String servicoNome;
        @NotNull(message = "Quantidade é obrigatória")
        private Integer quantidade;
        private BigDecimal valorUnitario;
        private BigDecimal valorTotal;
        private String detalhes;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PedidoAnexoDTO {
        private Long id;
        private String nomeArquivo;
        private String tipoMime;
        private String caminhoArquivo;
        private Long tamanhoBytes;
        private LocalDateTime criadoEm;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PedidoHistoricoDTO {
        private Long id;
        private String usuarioNome;
        private String statusAnterior;
        private String statusNovo;
        private String observacao;
        private LocalDateTime dataHora;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class StatusUpdateRequest {
        @NotNull(message = "Novo status é obrigatório")
        private Pedido.StatusPedido statusNovo;
        private String observacao;
    }
}
