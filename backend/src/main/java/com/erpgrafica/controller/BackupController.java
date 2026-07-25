package com.erpgrafica.controller;

import com.erpgrafica.service.BackupService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@RestController
@RequestMapping("/backup")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Backup de Segurança", description = "Backup automático e download de dump SQL (Apenas Admin)")
public class BackupController {

    private final BackupService backupService;

    @GetMapping("/download")
    @Operation(summary = "Gerar e baixar o backup SQL completo do banco de dados")
    public ResponseEntity<byte[]> downloadBackup() {
        byte[] backupBytes = backupService.gerarBackupSqlDump();
        String filename = "backup_erp_grafica_" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss")) + ".sql";

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(backupBytes);
    }
}
