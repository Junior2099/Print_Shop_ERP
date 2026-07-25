package com.erpgrafica.dto;

import com.erpgrafica.domain.MensagemWhatsApp;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

public class WhatsAppDTO {

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ConversaDTO {
        private Long id;
        private Long clienteId;
        private String clienteNome;
        private String numeroWhatsapp;
        private String ultimaMensagem;
        private LocalDateTime ultimaAtualizacao;
        private Integer naoLidas;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MensagemDTO {
        private Long id;
        private Long conversaId;
        private MensagemWhatsApp.DirecaoMensagem direcao;
        private String conteudo;
        private MensagemWhatsApp.TipoMidia tipoMidia;
        private String urlMidia;
        private MensagemWhatsApp.StatusEntrega statusEntrega;
        private LocalDateTime dataHora;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class EnviarMensagemRequest {
        private Long clienteId;
        private String conteudo;
        private MensagemWhatsApp.TipoMidia tipoMidia;
        private String urlMidia;
    }
}
