package com.erpgrafica.domain;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "produtos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Produto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String nome;

    @Column(nullable = false, length = 80)
    private String categoria;

    @Column(length = 120)
    private String fornecedor;

    @Column(name = "codigo_barras", unique = true, length = 60)
    private String codigoBarras;

    @Column(nullable = false, precision = 12, scale = 3)
    @Builder.Default
    private BigDecimal quantidade = BigDecimal.ZERO;

    @Column(name = "quantidade_minima", nullable = false, precision = 12, scale = 3)
    @Builder.Default
    private BigDecimal quantidadeMinima = BigDecimal.ZERO;

    @Column(name = "valor_compra", nullable = false, precision = 12, scale = 2)
    @Builder.Default
    private BigDecimal valorCompra = BigDecimal.ZERO;

    @Column(name = "valor_venda", nullable = false, precision = 12, scale = 2)
    @Builder.Default
    private BigDecimal valorVenda = BigDecimal.ZERO;

    @Column(length = 100)
    private String localizacao;

    @Column(nullable = false, length = 20)
    @Builder.Default
    private String unidade = "UN";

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
