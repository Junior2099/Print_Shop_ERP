package com.erpgrafica.controller;

import com.erpgrafica.dto.ServicoDTO;
import com.erpgrafica.service.ServicoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/servicos")
@RequiredArgsConstructor
@Tag(name = "Catálogo de Serviços", description = "Serviços gráficos, preços, composições e insumos")
public class ServicoController {

    private final ServicoService servicoService;

    @GetMapping
    @Operation(summary = "Listar catálogo de serviços ativos com filtro de busca")
    public ResponseEntity<List<ServicoDTO>> listar(@RequestParam(required = false) String busca) {
        return ResponseEntity.ok(servicoService.pesquisar(busca));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar serviço por ID com lista de insumos associados")
    public ResponseEntity<ServicoDTO> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(servicoService.buscarPorId(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'GERENTE')")
    @Operation(summary = "Cadastrar novo serviço ou atualizar preço/composição (Apenas Gerente/Admin)")
    public ResponseEntity<ServicoDTO> salvar(@Valid @RequestBody ServicoDTO dto) {
        return ResponseEntity.ok(servicoService.salvar(dto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'GERENTE')")
    @Operation(summary = "Excluir serviço do catálogo pelo ID")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        servicoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
