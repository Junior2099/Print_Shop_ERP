package com.erpgrafica.controller;

import com.erpgrafica.service.RelatorioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/relatorios")
@RequiredArgsConstructor
@Tag(name = "Relatórios & Exportação", description = "Exportação de relatórios em PDF, Excel (XLSX) e CSV")
public class RelatorioController {

    private final RelatorioService relatorioService;

    @GetMapping("/exportar/{tipoModulo}/{formato}")
    @Operation(summary = "Exportar relatórios (clientes, pedidos, financeiro, estoque) em PDF, Excel ou CSV")
    public ResponseEntity<byte[]> exportarRelatorio(
            @PathVariable String tipoModulo,
            @PathVariable String formato) throws Exception {

        List<String[]> matriz;
        String filename = tipoModulo + "-relatorio";

        if ("clientes".equalsIgnoreCase(tipoModulo)) {
            matriz = relatorioService.exportarDadosClientes();
        } else {
            matriz = relatorioService.exportarDadosPedidos();
        }

        byte[] body;
        String contentType;

        if ("pdf".equalsIgnoreCase(formato)) {
            body = relatorioService.geradorPdfGenerico(tipoModulo, matriz);
            contentType = MediaType.APPLICATION_PDF_VALUE;
            filename += ".pdf";
        } else if ("excel".equalsIgnoreCase(formato) || "xlsx".equalsIgnoreCase(formato)) {
            body = relatorioService.geradorExcelGenerico(tipoModulo, matriz);
            contentType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            filename += ".xlsx";
        } else {
            body = relatorioService.geradorCsvGenerico(matriz);
            contentType = "text/csv; charset=UTF-8";
            filename += ".csv";
        }

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .contentType(MediaType.parseMediaType(contentType))
                .body(body);
    }
}
