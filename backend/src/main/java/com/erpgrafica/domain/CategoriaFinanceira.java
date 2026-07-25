package com.erpgrafica.domain;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "categorias_financeiras")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoriaFinanceira {

    public enum TipoCategoria {
        RECEITA, DESPESA
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nome;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TipoCategoria tipo;
}
