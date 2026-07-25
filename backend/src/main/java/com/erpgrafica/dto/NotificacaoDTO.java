package com.erpgrafica.dto;

import com.erpgrafica.domain.Notificacao;
import lombok.*;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NotificacaoDTO {
    private Long id;
    private String titulo;
    private String mensagem;
    private Notificacao.TipoNotificacao tipo;
    private Boolean lida;
    private String link;
    private LocalDateTime criadoEm;
}
