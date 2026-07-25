package com.erpgrafica.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "mensagens_whatsapp")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MensagemWhatsApp {

    public enum DirecaoMensagem {
        ENVIADA, RECEBIDA
    }

    public enum TipoMidia {
        TEXTO, IMAGEM, PDF, COMPROVANTE, ORCAMENTO
    }

    public enum StatusEntrega {
        ENVIANDO, ENVIADO, ENTREGUE, LIDO, FALHA
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "conversa_id", nullable = false)
    private ConversaWhatsApp conversa;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private DirecaoMensagem direcao;

    @Column(columnDefinition = "TEXT")
    private String conteudo;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_midia", nullable = false, length = 30)
    @Builder.Default
    private TipoMidia tipoMidia = TipoMidia.TEXTO;

    @Column(name = "url_midia", length = 500)
    private String urlMidia;

    @Enumerated(EnumType.STRING)
    @Column(name = "status_entrega", nullable = false, length = 20)
    @Builder.Default
    private StatusEntrega statusEntrega = StatusEntrega.ENVIADO;

    @Column(name = "data_hora", nullable = false)
    @Builder.Default
    private LocalDateTime dataHora = LocalDateTime.now();
}
