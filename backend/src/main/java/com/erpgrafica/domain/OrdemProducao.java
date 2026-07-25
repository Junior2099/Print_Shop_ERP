package com.erpgrafica.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "ordens_producao")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrdemProducao {

    public enum StatusOP {
        PENDENTE, EM_ANDAMENTO, PAUSADO, CONCLUIDO, CANCELADO
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "numero_op", nullable = false, unique = true, length = 30)
    private String numeroOp;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pedido_id", nullable = false)
    private Pedido pedido;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "funcionario_id", nullable = false)
    private Usuario funcionarioResponsavel;

    @Column(name = "data_inicio")
    private LocalDate dataInicio;

    @Column(name = "hora_inicio")
    private LocalTime horaInicio;

    @Column(name = "data_final")
    private LocalDate dataFinal;

    @Column(name = "hora_final")
    private LocalTime horaFinal;

    @Column(name = "tempo_gasto_minutos")
    @Builder.Default
    private Integer tempoGastoMinutos = 0;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private StatusOP status = StatusOP.PENDENTE;

    @Column(columnDefinition = "TEXT")
    private String observacoes;

    @OneToMany(mappedBy = "ordemProducao", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<OpMaterial> materiaisConsumidos = new ArrayList<>();

    @Column(name = "criado_em", nullable = false, updatable = false)
    private LocalDateTime criadoEm;

    @Column(name = "atualizado_em")
    private LocalDateTime atualizadoEm;

    @PrePersist
    protected void onCreate() {
        criadoEm = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        atualizadoEm = LocalDateTime.now();
    }
}
