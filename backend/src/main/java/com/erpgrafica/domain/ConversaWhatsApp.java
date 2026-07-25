package com.erpgrafica.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "conversas_whatsapp")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConversaWhatsApp {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cliente_id", nullable = false, unique = true)
    private Cliente cliente;

    @Column(name = "numero_whatsapp", nullable = false, length = 30)
    private String numeroWhatsapp;

    @Column(name = "ultima_mensagem", columnDefinition = "TEXT")
    private String ultimaMensagem;

    @Column(name = "ultima_atualizacao", nullable = false)
    @Builder.Default
    private LocalDateTime ultimaAtualizacao = LocalDateTime.now();

    @Column(name = "nao_lidas", nullable = false)
    @Builder.Default
    private Integer naoLidas = 0;

    @OneToMany(mappedBy = "conversa", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<MensagemWhatsApp> mensagens = new ArrayList<>();
}
