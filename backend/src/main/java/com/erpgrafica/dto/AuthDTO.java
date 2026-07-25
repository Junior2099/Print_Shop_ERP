package com.erpgrafica.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.util.Set;

public class AuthDTO {

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class LoginRequest {
        @NotBlank(message = "O login é obrigatório")
        private String login;

        @NotBlank(message = "A senha é obrigatória")
        private String senha;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class JwtResponse {
        private String token;
        @Builder.Default
        private String type = "Bearer";
        private Long id;
        private String login;
        private String nome;
        private String cargo;
        private Set<String> roles;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UsuarioDTO {
        private Long id;
        private String nome;
        private String telefone;
        private String cargo;
        private String login;
        private Boolean ativo;
        private Set<String> roles;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UsuarioCreateRequest {
        @NotBlank(message = "Nome é obrigatório")
        private String nome;

        private String telefone;

        @NotBlank(message = "Cargo é obrigatório")
        private String cargo;

        @NotBlank(message = "Login é obrigatório")
        private String login;

        @NotBlank(message = "Senha é obrigatória")
        private String senha;

        private Set<String> roles;
    }
}
