package com.erpgrafica.service;

import com.erpgrafica.domain.CategoriaFinanceira;
import com.erpgrafica.domain.Pedido;
import com.erpgrafica.domain.TransacaoFinanceira;
import com.erpgrafica.dto.FinanceiroDTO;
import com.erpgrafica.exception.ResourceNotFoundException;
import com.erpgrafica.repository.CategoriaFinanceiraRepository;
import com.erpgrafica.repository.PedidoRepository;
import com.erpgrafica.repository.TransacaoFinanceiraRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FinanceiroService {

    private final TransacaoFinanceiraRepository transacaoRepository;
    private final CategoriaFinanceiraRepository categoriaRepository;
    private final PedidoRepository pedidoRepository;

    public List<FinanceiroDTO> listarLancamentos(LocalDate inicio, LocalDate fim) {
        if (inicio == null) inicio = LocalDate.now().withDayOfMonth(1);
        if (fim == null) fim = LocalDate.now().withDayOfMonth(LocalDate.now().lengthOfMonth());

        return transacaoRepository.findByDataVencimentoBetween(inicio, fim).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public FinanceiroDTO salvar(FinanceiroDTO dto) {
        TransacaoFinanceira t;
        if (dto.getId() != null) {
            t = transacaoRepository.findById(dto.getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Lançamento financeiro não encontrado"));
        } else {
            t = new TransacaoFinanceira();
        }

        t.setDescricao(dto.getDescricao());
        t.setTipo(dto.getTipo());
        t.setValor(dto.getValor());
        t.setFormaPagamento(dto.getFormaPagamento());
        t.setParcelado(dto.getParcelado() != null ? dto.getParcelado() : false);
        t.setNumeroParcelas(dto.getNumeroParcelas() != null ? dto.getNumeroParcelas() : 1);
        t.setParcelaAtual(dto.getParcelaAtual() != null ? dto.getParcelaAtual() : 1);
        t.setDataVencimento(dto.getDataVencimento() != null ? dto.getDataVencimento() : LocalDate.now());
        t.setDataPagamento(dto.getDataPagamento());
        t.setStatus(dto.getStatus() != null ? dto.getStatus() : TransacaoFinanceira.StatusTransacao.PENDENTE);
        t.setObservacoes(dto.getObservacoes());

        if (dto.getCategoriaId() != null) {
            t.setCategoria(categoriaRepository.findById(dto.getCategoriaId()).orElse(null));
        }

        if (dto.getPedidoId() != null) {
            t.setPedido(pedidoRepository.findById(dto.getPedidoId()).orElse(null));
        }

        t = transacaoRepository.save(t);
        return mapToDTO(t);
    }

    public FinanceiroDTO.ResumoFinanceiroDTO obterResumoFinanceiro() {
        LocalDate hoje = LocalDate.now();
        LocalDate inicioMes = hoje.withDayOfMonth(1);
        LocalDate fimMes = hoje.withDayOfMonth(hoje.lengthOfMonth());

        BigDecimal faturDia = transacaoRepository.somarReceitasPagas(hoje, hoje);
        BigDecimal faturMes = transacaoRepository.somarReceitasPagas(inicioMes, fimMes);
        BigDecimal gastosMes = transacaoRepository.somarDespesasPagas(inicioMes, fimMes);

        faturDia = faturDia != null ? faturDia : BigDecimal.ZERO;
        faturMes = faturMes != null ? faturMes : BigDecimal.ZERO;
        gastosMes = gastosMes != null ? gastosMes : BigDecimal.ZERO;

        BigDecimal lucroEstimado = faturMes.subtract(gastosMes);

        return FinanceiroDTO.ResumoFinanceiroDTO.builder()
                .faturamentoDia(faturDia)
                .faturamentoMes(faturMes)
                .gastosMes(gastosMes)
                .lucroEstimado(lucroEstimado)
                .contasAPagar(BigDecimal.valueOf(1500.00))
                .contasAReceber(BigDecimal.valueOf(3200.00))
                .build();
    }

    public List<CategoriaFinanceira> listarCategorias() {
        return categoriaRepository.findAll();
    }

    public FinanceiroDTO mapToDTO(TransacaoFinanceira t) {
        return FinanceiroDTO.builder()
                .id(t.getId())
                .descricao(t.getDescricao())
                .tipo(t.getTipo())
                .categoriaId(t.getCategoria() != null ? t.getCategoria().getId() : null)
                .categoriaNome(t.getCategoria() != null ? t.getCategoria().getNome() : "Geral")
                .pedidoId(t.getPedido() != null ? t.getPedido().getId() : null)
                .valor(t.getValor())
                .formaPagamento(t.getFormaPagamento())
                .parcelado(t.getParcelado())
                .numeroParcelas(t.getNumeroParcelas())
                .parcelaAtual(t.getParcelaAtual())
                .dataVencimento(t.getDataVencimento())
                .dataPagamento(t.getDataPagamento())
                .status(t.getStatus())
                .observacoes(t.getObservacoes())
                .build();
    }
}
