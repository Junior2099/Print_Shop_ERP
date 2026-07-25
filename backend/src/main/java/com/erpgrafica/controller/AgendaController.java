package com.erpgrafica.controller;

import com.erpgrafica.dto.AgendaDTO;
import com.erpgrafica.service.AgendaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/agenda")
@RequiredArgsConstructor
@Tag(name = "Agenda & Calendário", description = "Compromissos, entregas, retiradas e lembretes")
public class AgendaController {

    private final AgendaService agendaService;

    @GetMapping
    @Operation(summary = "Listar eventos da agenda em um intervalo de tempo")
    public ResponseEntity<List<AgendaDTO>> listarEventos(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime inicio,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime fim) {
        return ResponseEntity.ok(agendaService.listarEventos(inicio, fim));
    }

    @PostMapping
    @Operation(summary = "Criar ou atualizar evento na agenda")
    public ResponseEntity<AgendaDTO> salvar(@Valid @RequestBody AgendaDTO dto) {
        return ResponseEntity.ok(agendaService.salvar(dto));
    }

    @PatchMapping("/{id}/concluido")
    @Operation(summary = "Alternar status de conclusão do evento")
    public ResponseEntity<Void> alternarConcluido(@PathVariable Long id) {
        agendaService.alternarConcluido(id);
        return ResponseEntity.ok().build();
    }
}
