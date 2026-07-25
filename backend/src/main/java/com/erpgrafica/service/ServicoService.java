package com.erpgrafica.service;

import com.erpgrafica.domain.Produto;
import com.erpgrafica.domain.Servico;
import com.erpgrafica.domain.ServicoInsumo;
import com.erpgrafica.dto.ServicoDTO;
import com.erpgrafica.exception.ResourceNotFoundException;
import com.erpgrafica.repository.ProdutoRepository;
import com.erpgrafica.repository.ServicoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ServicoService {

    private final ServicoRepository servicoRepository;
    private final ProdutoRepository produtoRepository;

    public List<ServicoDTO> listarTodos() {
        return servicoRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public List<ServicoDTO> pesquisar(String busca) {
        if (busca == null || busca.isBlank()) {
            return listarTodos();
        }
        return servicoRepository.pesquisarGeral(busca).stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public ServicoDTO buscarPorId(Long id) {
        Servico servico = servicoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Serviço não encontrado"));
        return mapToDTO(servico);
    }

    @Transactional
    public ServicoDTO salvar(ServicoDTO dto) {
        Servico servico;
        if (dto.getId() != null) {
            servico = servicoRepository.findById(dto.getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Serviço não encontrado"));
            servico.getMateriaisUtilizados().clear();
        } else {
            servico = new Servico();
        }

        servico.setNome(dto.getNome());
        servico.setDescricao(dto.getDescricao());
        servico.setPreco(dto.getPreco());
        servico.setTempoMedioMinutos(dto.getTempoMedioMinutos() != null ? dto.getTempoMedioMinutos() : 30);
        servico.setCategoria(dto.getCategoria());
        servico.setAtivo(dto.getAtivo() != null ? dto.getAtivo() : true);

        if (dto.getMateriaisUtilizados() != null) {
            for (ServicoDTO.ServicoInsumoDTO insumoDTO : dto.getMateriaisUtilizados()) {
                Produto produto = produtoRepository.findById(insumoDTO.getProdutoId())
                        .orElseThrow(() -> new ResourceNotFoundException("Produto insumo não encontrado com ID: " + insumoDTO.getProdutoId()));

                ServicoInsumo si = ServicoInsumo.builder()
                        .servico(servico)
                        .produto(produto)
                        .quantidadeUsada(insumoDTO.getQuantidadeUsada())
                        .build();

                servico.getMateriaisUtilizados().add(si);
            }
        }

        servico = servicoRepository.save(servico);
        return mapToDTO(servico);
    }

    @Transactional
    public void deletar(Long id) {
        if (!servicoRepository.existsById(id)) {
            throw new ResourceNotFoundException("Serviço não encontrado");
        }
        servicoRepository.deleteById(id);
    }

    public ServicoDTO mapToDTO(Servico s) {
        List<ServicoDTO.ServicoInsumoDTO> insumos = s.getMateriaisUtilizados().stream()
                .map(m -> ServicoDTO.ServicoInsumoDTO.builder()
                        .id(m.getId())
                        .produtoId(m.getProduto().getId())
                        .produtoNome(m.getProduto().getNome())
                        .quantidadeUsada(m.getQuantidadeUsada())
                        .build())
                .collect(Collectors.toList());

        return ServicoDTO.builder()
                .id(s.getId())
                .nome(s.getNome())
                .descricao(s.getDescricao())
                .preco(s.getPreco())
                .tempoMedioMinutos(s.getTempoMedioMinutos())
                .categoria(s.getCategoria())
                .ativo(s.getAtivo())
                .materiaisUtilizados(insumos)
                .build();
    }
}
