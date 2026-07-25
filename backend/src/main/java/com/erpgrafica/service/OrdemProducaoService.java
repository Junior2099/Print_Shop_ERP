package com.erpgrafica.service;

import com.erpgrafica.domain.OpMaterial;
import com.erpgrafica.domain.OrdemProducao;
import com.erpgrafica.domain.Produto;
import com.erpgrafica.domain.Usuario;
import com.erpgrafica.dto.OrdemProducaoDTO;
import com.erpgrafica.exception.ResourceNotFoundException;
import com.erpgrafica.repository.OpMaterialRepository;
import com.erpgrafica.repository.OrdemProducaoRepository;
import com.erpgrafica.repository.ProdutoRepository;
import com.erpgrafica.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrdemProducaoService {

    private final OrdemProducaoRepository opRepository;
    private final ProdutoRepository produtoRepository;

    public List<OrdemProducaoDTO> listarTodas() {
        return opRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public List<OrdemProducaoDTO> listarPorFuncionario(Long funcionarioId) {
        return opRepository.findByFuncionarioResponsavelId(funcionarioId).stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public OrdemProducaoDTO buscarPorId(Long id) {
        OrdemProducao op = opRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ordem de Produção não encontrada"));
        return mapToDTO(op);
    }

    @Transactional
    public OrdemProducaoDTO iniciarProducao(Long opId) {
        OrdemProducao op = opRepository.findById(opId)
                .orElseThrow(() -> new ResourceNotFoundException("Ordem de Produção não encontrada"));

        op.setStatus(OrdemProducao.StatusOP.EM_ANDAMENTO);
        op.setDataInicio(LocalDate.now());
        op.setHoraInicio(LocalTime.now());

        op = opRepository.save(op);
        return mapToDTO(op);
    }

    @Transactional
    public OrdemProducaoDTO concluirProducao(Long opId) {
        OrdemProducao op = opRepository.findById(opId)
                .orElseThrow(() -> new ResourceNotFoundException("Ordem de Produção não encontrada"));

        op.setStatus(OrdemProducao.StatusOP.CONCLUIDO);
        op.setDataFinal(LocalDate.now());
        op.setHoraFinal(LocalTime.now());

        if (op.getHoraInicio() != null) {
            long minutos = ChronoUnit.MINUTES.between(op.getHoraInicio(), op.getHoraFinal());
            op.setTempoGastoMinutos((int) Math.max(minutos, 1));
        }

        op = opRepository.save(op);
        return mapToDTO(op);
    }

    public OrdemProducaoDTO mapToDTO(OrdemProducao op) {
        List<OrdemProducaoDTO.OpMaterialDTO> materiais = op.getMateriaisConsumidos().stream().map(m ->
                OrdemProducaoDTO.OpMaterialDTO.builder()
                        .id(m.getId())
                        .produtoId(m.getProduto().getId())
                        .produtoNome(m.getProduto().getNome())
                        .quantidadeConsumida(m.getQuantidadeConsumida())
                        .build()
        ).collect(Collectors.toList());

        String primeiroServico = op.getPedido().getItens().isEmpty() ? "Serviço Gráfico" : op.getPedido().getItens().get(0).getServico().getNome();

        return OrdemProducaoDTO.builder()
                .id(op.getId())
                .numeroOp(op.getNumeroOp())
                .pedidoId(op.getPedido().getId())
                .numeroPedido(op.getPedido().getNumeroPedido())
                .clienteNome(op.getPedido().getCliente().getNome())
                .servicoNome(primeiroServico)
                .funcionarioId(op.getFuncionarioResponsavel().getId())
                .funcionarioNome(op.getFuncionarioResponsavel().getNome())
                .dataInicio(op.getDataInicio())
                .horaInicio(op.getHoraInicio())
                .dataFinal(op.getDataFinal())
                .horaFinal(op.getHoraFinal())
                .tempoGastoMinutos(op.getTempoGastoMinutos())
                .status(op.getStatus())
                .observacoes(op.getObservacoes())
                .materiaisConsumidos(materiais)
                .build();
    }
}
