package com.erpgrafica.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClienteDTO {
    private Long id;

    @NotBlank(message = "O nome do cliente é obrigatório")
    private String nome;

    private String cpfCnpj;
    private String telefone;

    @NotBlank(message = "O número de WhatsApp é obrigatório")
    private String whatsapp;

    private String email;
    private String endereco;
    private String cep;
    private String cidade;
    private String estado;
    private String observacoes;

    private LocalDateTime criadoEm;
    private LocalDateTime atualizadoEm;
}
