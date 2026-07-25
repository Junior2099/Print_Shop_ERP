package com.erpgrafica.service;

import com.erpgrafica.config.JwtUtils;
import com.erpgrafica.domain.LogAuditoria;
import com.erpgrafica.domain.Perfil;
import com.erpgrafica.domain.Usuario;
import com.erpgrafica.dto.AuthDTO;
import com.erpgrafica.exception.BusinessException;
import com.erpgrafica.exception.ResourceNotFoundException;
import com.erpgrafica.repository.LogAuditoriaRepository;
import com.erpgrafica.repository.PerfilRepository;
import com.erpgrafica.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UsuarioRepository usuarioRepository;
    private final PerfilRepository perfilRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;
    private final LogAuditoriaRepository logAuditoriaRepository;

    public AuthDTO.JwtResponse autenticar(AuthDTO.LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getLogin(), request.getSenha())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        Usuario usuario = usuarioRepository.findByLogin(request.getLogin())
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado"));

        Set<String> roles = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toSet());

        // Registrar auditoria de login
        logAuditoriaRepository.save(LogAuditoria.builder()
                .usuario(usuario.getLogin())
                .acao("LOGIN_SUCESSO")
                .entidade("Usuario")
                .entidadeId(usuario.getId().toString())
                .detalhes("Login realizado com sucesso no sistema")
                .dataHora(LocalDateTime.now())
                .build());

        return AuthDTO.JwtResponse.builder()
                .token(jwt)
                .id(usuario.getId())
                .login(usuario.getLogin())
                .nome(usuario.getNome())
                .cargo(usuario.getCargo())
                .roles(roles)
                .build();
    }

    @Transactional
    public AuthDTO.UsuarioDTO criarUsuario(AuthDTO.UsuarioCreateRequest request) {
        if (usuarioRepository.existsByLogin(request.getLogin())) {
            throw new BusinessException("Login já está em uso por outro usuário");
        }

        Set<Perfil> perfis = new HashSet<>();
        if (request.getRoles() != null && !request.getRoles().isEmpty()) {
            request.getRoles().forEach(role -> {
                Perfil perfil = perfilRepository.findByNome(role)
                        .orElseGet(() -> perfilRepository.save(Perfil.builder().nome(role).build()));
                perfis.add(perfil);
            });
        } else {
            Perfil perfilPadrao = perfilRepository.findByNome("ROLE_FUNCIONARIO")
                    .orElseGet(() -> perfilRepository.save(Perfil.builder().nome("ROLE_FUNCIONARIO").descricao("Funcionário").build()));
            perfis.add(perfilPadrao);
        }

        Usuario usuario = Usuario.builder()
                .nome(request.getNome())
                .telefone(request.getTelefone())
                .cargo(request.getCargo())
                .login(request.getLogin())
                .senha(passwordEncoder.encode(request.getSenha()))
                .ativo(true)
                .perfis(perfis)
                .build();

        usuario = usuarioRepository.save(usuario);

        return AuthDTO.UsuarioDTO.builder()
                .id(usuario.getId())
                .nome(usuario.getNome())
                .telefone(usuario.getTelefone())
                .cargo(usuario.getCargo())
                .login(usuario.getLogin())
                .ativo(usuario.getAtivo())
                .roles(usuario.getPerfis().stream().map(Perfil::getNome).collect(Collectors.toSet()))
                .build();
    }
}
