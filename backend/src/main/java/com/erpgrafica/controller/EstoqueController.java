package com.erpgrafica.controller;

import com.erpgrafica.dto.MovimentacaoDTO;
import com.erpgrafica.dto.ProdutoDTO;
import com.erpgrafica.service.EstoqueService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/estoque")
@RequiredArgsConstructor
@Tag(name = "Estoque & Insumos", description = "Produtos, baixas automáticas, código de barras e movimentações")
public class EstoqueController {

    private final EstoqueService estoqueService;

    @GetMapping
    @Operation(summary = "Listar produtos em estoque com filtro opcional por busca")
    public ResponseEntity<List<ProdutoDTO>> listar(@RequestParam(required = false) String busca) {
        return ResponseEntity.ok(estoqueService.pesquisar(busca));
    }

    @GetMapping("/codigo-barras/{codigo}")
    @Operation(summary = "Buscar produto instantaneamente por Código de Barras")
    public ResponseEntity<ProdutoDTO> buscarPorCodigo(@PathVariable String codigo) {
        return ResponseEntity.ok(estoqueService.buscarPorCodigoBarras(codigo));
    }

    @GetMapping("/alertas")
    @Operation(summary = "Listar produtos que atingiram ou estão abaixo da quantidade mínima de estoque")
    public ResponseEntity<List<ProdutoDTO>> listarAlertas() {
        return ResponseEntity.ok(estoqueService.listarEstoqueBaixo());
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'GERENTE')")
    @Operation(summary = "Cadastrar ou atualizar produto no estoque")
    public ResponseEntity<ProdutoDTO> salvar(@Valid @RequestBody ProdutoDTO dto) {
        return ResponseEntity.ok(estoqueService.salvar(dto));
    }

    @PostMapping("/movimentar")
    @PreAuthorize("hasAnyRole('ADMIN', 'GERENTE')")
    @Operation(summary = "Registrar movimentação manual de entrada, saída ou ajuste de estoque")
    public ResponseEntity<MovimentacaoDTO> movimentar(@Valid @RequestBody MovimentacaoDTO dto, Authentication auth) {
        return ResponseEntity.ok(estoqueService.movimentarEstoque(dto, auth.getName()));
    }

    @GetMapping("/movimentacoes/{produtoId}")
    @Operation(summary = "Histórico completo de entradas e saídas de um determinado produto")
    public ResponseEntity<List<MovimentacaoDTO>> listarMovimentacoes(@PathVariable Long produtoId) {
        return ResponseEntity.ok(estoqueService.listarMovimentacoes(produtoId));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'GERENTE')")
    @Operation(summary = "Excluir produto do estoque pelo ID")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        estoqueService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
