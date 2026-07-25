package com.erpgrafica.controller;

import com.erpgrafica.domain.CategoriaFinanceira;
import com.erpgrafica.dto.FinanceiroDTO;
import com.erpgrafica.service.FinanceiroService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/financeiro")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('ADMIN', 'GERENTE')")
@Tag(name = "Controle Financeiro", description = "Despesas, Receitas, Fluxo de caixa e DRE")
public class FinanceiroController {

    private final FinanceiroService financeiroService;

    @GetMapping("/lancamentos")
    @Operation(summary = "Listar lançamentos de receitas e despesas por período de vencimento")
    public ResponseEntity<List<FinanceiroDTO>> listarLancamentos(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
        return ResponseEntity.ok(financeiroService.listarLancamentos(inicio, fim));
    }

    @PostMapping("/lancamentos")
    @Operation(summary = "Registrar despesa ou receita (Água, Luz, Aluguel, Salários, Impostos, Recebimentos)")
    public ResponseEntity<FinanceiroDTO> salvar(@Valid @RequestBody FinanceiroDTO dto) {
        return ResponseEntity.ok(financeiroService.salvar(dto));
    }

    @GetMapping("/resumo")
    @Operation(summary = "Resumo financeiro do mês (Faturamento do dia, faturamento do mês, gastos e lucro estimado)")
    public ResponseEntity<FinanceiroDTO.ResumoFinanceiroDTO> obterResumo() {
        return ResponseEntity.ok(financeiroService.obterResumoFinanceiro());
    }

    @GetMapping("/categorias")
    @Operation(summary = "Listar categorias financeiras cadastradas")
    public ResponseEntity<List<CategoriaFinanceira>> listarCategorias() {
        return ResponseEntity.ok(financeiroService.listarCategorias());
    }
}
