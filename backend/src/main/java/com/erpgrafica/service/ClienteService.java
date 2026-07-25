package com.erpgrafica.service;

import com.erpgrafica.domain.Cliente;
import com.erpgrafica.dto.ClienteDTO;
import com.erpgrafica.exception.ResourceNotFoundException;
import com.erpgrafica.repository.ClienteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClienteService {

    private final ClienteRepository clienteRepository;

    public List<ClienteDTO> listarTodos() {
        return clienteRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<ClienteDTO> pesquisar(String busca) {
        if (busca == null || busca.isBlank()) {
            return listarTodos();
        }
        return clienteRepository.pesquisarGeral(busca).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public ClienteDTO buscarPorId(Long id) {
        Cliente cliente = clienteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cliente não encontrado com ID: " + id));
        return mapToDTO(cliente);
    }

    @Transactional
    public ClienteDTO salvar(ClienteDTO dto) {
        Cliente cliente;
        if (dto.getId() != null) {
            cliente = clienteRepository.findById(dto.getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Cliente não encontrado"));
        } else {
            cliente = new Cliente();
        }

        cliente.setNome(dto.getNome());
        cliente.setCpfCnpj(dto.getCpfCnpj());
        cliente.setTelefone(dto.getTelefone());
        cliente.setWhatsapp(dto.getWhatsapp());
        cliente.setEmail(dto.getEmail());
        cliente.setEndereco(dto.getEndereco());
        cliente.setCep(dto.getCep());
        cliente.setCidade(dto.getCidade());
        cliente.setEstado(dto.getEstado());
        cliente.setObservacoes(dto.getObservacoes());

        cliente = clienteRepository.save(cliente);
        return mapToDTO(cliente);
    }

    @Transactional
    public void deletar(Long id) {
        if (!clienteRepository.existsById(id)) {
            throw new ResourceNotFoundException("Cliente não encontrado");
        }
        clienteRepository.deleteById(id);
    }

    public ClienteDTO mapToDTO(Cliente cliente) {
        return ClienteDTO.builder()
                .id(cliente.getId())
                .nome(cliente.getNome())
                .cpfCnpj(cliente.getCpfCnpj())
                .telefone(cliente.getTelefone())
                .whatsapp(cliente.getWhatsapp())
                .email(cliente.getEmail())
                .endereco(cliente.getEndereco())
                .cep(cliente.getCep())
                .cidade(cliente.getCidade())
                .estado(cliente.getEstado())
                .observacoes(cliente.getObservacoes())
                .criadoEm(cliente.getCriadoEm())
                .atualizadoEm(cliente.getAtualizadoEm())
                .build();
    }
}
