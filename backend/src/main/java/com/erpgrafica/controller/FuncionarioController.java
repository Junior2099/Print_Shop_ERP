package com.erpgrafica.controller;

import com.erpgrafica.dto.AuthDTO;
import com.erpgrafica.service.FuncionarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/funcionarios")
@RequiredArgsConstructor
@Tag(name = "Controle de Funcionários", description = "Gestão de equipe, cargos e permissões RBAC")
public class FuncionarioController {

    private final FuncionarioService funcionarioService;

    @GetMapping
    @Operation(summary = "Listar todos os funcionários e usuários cadastrados no ERP")
    public ResponseEntity<List<AuthDTO.UsuarioDTO>> listarTodos() {
        return ResponseEntity.ok(funcionarioService.listarTodos());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar funcionário por ID")
    public ResponseEntity<AuthDTO.UsuarioDTO> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(funcionarioService.buscarPorId(id));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'GERENTE')")
    @Operation(summary = "Ativar ou desativar acesso do funcionário (Ativo / Inativo)")
    public ResponseEntity<Void> alternarStatus(@PathVariable Long id) {
        funcionarioService.alternarStatus(id);
        return ResponseEntity.ok().build();
    }
}
