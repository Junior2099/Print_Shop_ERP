package com.erpgrafica.service;

import com.erpgrafica.domain.Perfil;
import com.erpgrafica.domain.Usuario;
import com.erpgrafica.dto.AuthDTO;
import com.erpgrafica.exception.ResourceNotFoundException;
import com.erpgrafica.repository.PerfilRepository;
import com.erpgrafica.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FuncionarioService {

    private final UsuarioRepository usuarioRepository;
    private final PerfilRepository perfilRepository;
    private final PasswordEncoder passwordEncoder;

    public List<AuthDTO.UsuarioDTO> listarTodos() {
        return usuarioRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public AuthDTO.UsuarioDTO buscarPorId(Long id) {
        Usuario u = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário/Funcionário não encontrado"));
        return mapToDTO(u);
    }

    @Transactional
    public void alternarStatus(Long id) {
        Usuario u = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado"));
        u.setAtivo(!u.getAtivo());
        usuarioRepository.save(u);
    }

    public AuthDTO.UsuarioDTO mapToDTO(Usuario u) {
        Set<String> roles = u.getPerfis().stream().map(Perfil::getNome).collect(Collectors.toSet());
        return AuthDTO.UsuarioDTO.builder()
                .id(u.getId())
                .nome(u.getNome())
                .telefone(u.getTelefone())
                .cargo(u.getCargo())
                .login(u.getLogin())
                .ativo(u.getAtivo())
                .roles(roles)
                .build();
    }
}
