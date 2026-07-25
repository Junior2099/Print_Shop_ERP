package com.erpgrafica.controller;

import com.erpgrafica.dto.NotificacaoDTO;
import com.erpgrafica.service.NotificationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notificacoes")
@RequiredArgsConstructor
@Tag(name = "Notificações em Tempo Real", description = "Central de Notificações via WebSocket e HTTP")
public class NotificacaoController {

    private final NotificationService notificationService;

    @GetMapping
    @Operation(summary = "Listar notificações mais recentes")
    public ResponseEntity<List<NotificacaoDTO>> listarRecentes() {
        return ResponseEntity.ok(notificationService.listarRecentes());
    }

    @GetMapping("/nao-lidas")
    @Operation(summary = "Listar apenas notificações não lidas")
    public ResponseEntity<List<NotificacaoDTO>> listarNaoLidas() {
        return ResponseEntity.ok(notificationService.listarNaoLidas());
    }

    @PatchMapping("/{id}/lida")
    @Operation(summary = "Marcar notificação como lida")
    public ResponseEntity<Void> marcarComoLida(@PathVariable Long id) {
        notificationService.marcarComoLida(id);
        return ResponseEntity.ok().build();
    }
}
