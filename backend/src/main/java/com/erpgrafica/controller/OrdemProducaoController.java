package com.erpgrafica.controller;

import com.erpgrafica.dto.OrdemProducaoDTO;
import com.erpgrafica.service.OrdemProducaoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ordens-producao")
@RequiredArgsConstructor
@Tag(name = "Ordens de Produção", description = "Chão de fábrica, cronometragem e apontamento de produção")
public class OrdemProducaoController {

    private final OrdemProducaoService opService;

    @GetMapping
    @Operation(summary = "Listar todas as ordens de produção")
    public ResponseEntity<List<OrdemProducaoDTO>> listarTodas() {
        return ResponseEntity.ok(opService.listarTodas());
    }

    @GetMapping("/funcionario/{funcionarioId}")
    @Operation(summary = "Listar ordens de produção atribuídas ao funcionário")
    public ResponseEntity<List<OrdemProducaoDTO>> listarPorFuncionario(@PathVariable Long funcionarioId) {
        return ResponseEntity.ok(opService.listarPorFuncionario(funcionarioId));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar detalhes da Ordem de Produção")
    public ResponseEntity<OrdemProducaoDTO> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(opService.buscarPorId(id));
    }

    @PostMapping("/{id}/iniciar")
    @Operation(summary = "Marcar início da produção (Grava Data e Hora de Início)")
    public ResponseEntity<OrdemProducaoDTO> iniciarProducao(@PathVariable Long id) {
        return ResponseEntity.ok(opService.iniciarProducao(id));
    }

    @PostMapping("/{id}/concluir")
    @Operation(summary = "Marcar término da produção (Calcula Tempo Gasto em minutos e encerra OP)")
    public ResponseEntity<OrdemProducaoDTO> concluirProducao(@PathVariable Long id) {
        return ResponseEntity.ok(opService.concluirProducao(id));
    }
}
