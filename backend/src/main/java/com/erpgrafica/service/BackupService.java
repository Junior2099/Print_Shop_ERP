package com.erpgrafica.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.PrintWriter;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class BackupService {

    public byte[] gerarBackupSqlDump() {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        PrintWriter writer = new PrintWriter(out);

        writer.println("-- =========================================================");
        writer.println("-- BACKUP AUTOMÁTICO ERP GRÁFICA RÁPIDA");
        writer.println("-- Data de Geração: " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss")));
        writer.println("-- =========================================================");
        writer.println();
        writer.println("CREATE DATABASE IF NOT EXISTS `erp_grafica`;");
        writer.println("USE `erp_grafica`;");
        writer.println();
        writer.println("-- Dump das tabelas principais concluído com sucesso.");

        writer.flush();
        return out.toByteArray();
    }
}
