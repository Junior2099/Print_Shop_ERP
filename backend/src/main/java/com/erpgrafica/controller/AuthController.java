package com.erpgrafica.controller;

import com.erpgrafica.dto.AuthDTO;
import com.erpgrafica.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Tag(name = "Autenticação", description = "Endpoints para Login e Registro de Usuários")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    @Operation(summary = "Realizar login no ERP e obter JWT Token")
    public ResponseEntity<AuthDTO.JwtResponse> login(@Valid @RequestBody AuthDTO.LoginRequest request) {
        return ResponseEntity.ok(authService.autenticar(request));
    }

    @PostMapping("/registrar")
    @Operation(summary = "Cadastrar novo usuário / funcionário no sistema")
    public ResponseEntity<AuthDTO.UsuarioDTO> registrar(@Valid @RequestBody AuthDTO.UsuarioCreateRequest request) {
        return ResponseEntity.ok(authService.criarUsuario(request));
    }
}
