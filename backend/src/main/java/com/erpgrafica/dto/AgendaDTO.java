package com.erpgrafica.dto;

import com.erpgrafica.domain.AgendaEvento;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AgendaDTO {
    private Long id;

    @NotBlank(message = "Título é obrigatório")
    private String titulo;

    private String descricao;

    @NotNull(message = "Tipo de evento é obrigatório")
    private AgendaEvento.TipoEvento tipo;

    @NotNull(message = "Data e hora de início é obrigatória")
    private LocalDateTime dataHoraInicio;

    private LocalDateTime dataHoraFim;
    private Long pedidoId;
    private Boolean concluido;
}
