package com.erpgrafica.service;

import com.erpgrafica.domain.MovimentacaoEstoque;
import com.erpgrafica.domain.Notificacao;
import com.erpgrafica.domain.Produto;
import com.erpgrafica.domain.Usuario;
import com.erpgrafica.dto.MovimentacaoDTO;
import com.erpgrafica.dto.ProdutoDTO;
import com.erpgrafica.exception.BusinessException;
import com.erpgrafica.exception.ResourceNotFoundException;
import com.erpgrafica.repository.MovimentacaoEstoqueRepository;
import com.erpgrafica.repository.ProdutoRepository;
import com.erpgrafica.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EstoqueService {

    private final ProdutoRepository produtoRepository;
    private final MovimentacaoEstoqueRepository movimentacaoRepository;
    private final UsuarioRepository usuarioRepository;
    private final NotificationService notificationService;

    public List<ProdutoDTO> listarTodos() {
        return produtoRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<ProdutoDTO> pesquisar(String busca) {
        if (busca == null || busca.isBlank()) {
            return listarTodos();
        }
        return produtoRepository.pesquisarGeral(busca).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public ProdutoDTO buscarPorCodigoBarras(String codigo) {
        Produto p = produtoRepository.findByCodigoBarras(codigo)
                .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado com código de barras: " + codigo));
        return mapToDTO(p);
    }

    public List<ProdutoDTO> listarEstoqueBaixo() {
        return produtoRepository.findProdutosComEstoqueBaixo().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public ProdutoDTO salvar(ProdutoDTO dto) {
        Produto p;
        if (dto.getId() != null) {
            p = produtoRepository.findById(dto.getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado"));
        } else {
            p = new Produto();
        }

        p.setNome(dto.getNome());
        p.setCategoria(dto.getCategoria());
        p.setFornecedor(dto.getFornecedor());
        p.setCodigoBarras(dto.getCodigoBarras());
        p.setQuantidade(dto.getQuantidade() != null ? dto.getQuantidade() : BigDecimal.ZERO);
        p.setQuantidadeMinima(dto.getQuantidadeMinima() != null ? dto.getQuantidadeMinima() : BigDecimal.ZERO);
        p.setValorCompra(dto.getValorCompra());
        p.setValorVenda(dto.getValorVenda());
        p.setLocalizacao(dto.getLocalizacao());
        p.setUnidade(dto.getUnidade() != null ? dto.getUnidade() : "UN");

        p = produtoRepository.save(p);

        verificarAlertaEstoqueBaixo(p);

        return mapToDTO(p);
    }

    @Transactional
    public MovimentacaoDTO movimentarEstoque(MovimentacaoDTO dto, String usuarioLogin) {
        Produto p = produtoRepository.findById(dto.getProdutoId())
                .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado"));

        BigDecimal qtdAnterior = p.getQuantidade();
        BigDecimal qtdMovimento = dto.getQuantidade();

        if (dto.getTipo() == MovimentacaoEstoque.TipoMovimentacao.SAIDA_MANUAL ||
            dto.getTipo() == MovimentacaoEstoque.TipoMovimentacao.SAIDA_PEDIDO) {
            if (qtdAnterior.compareTo(qtdMovimento) < 0) {
                throw new BusinessException("Quantidade em estoque insuficiente (" + qtdAnterior + ") para dar saída de " + qtdMovimento);
            }
            p.setQuantidade(qtdAnterior.subtract(qtdMovimento));
        } else if (dto.getTipo() == MovimentacaoEstoque.TipoMovimentacao.ENTRADA) {
            p.setQuantidade(qtdAnterior.add(qtdMovimento));
        } else if (dto.getTipo() == MovimentacaoEstoque.TipoMovimentacao.AJUSTE) {
            p.setQuantidade(qtdMovimento);
        }

        produtoRepository.save(p);

        Usuario usuario = usuarioRepository.findByLogin(usuarioLogin).orElse(null);

        MovimentacaoEstoque mov = MovimentacaoEstoque.builder()
                .produto(p)
                .tipo(dto.getTipo())
                .quantidade(qtdMovimento)
                .quantidadeAnterior(qtdAnterior)
                .quantidadeNova(p.getQuantidade())
                .motivo(dto.getMotivo())
                .usuario(usuario)
                .dataHora(LocalDateTime.now())
                .build();

        mov = movimentacaoRepository.save(mov);

        verificarAlertaEstoqueBaixo(p);

        return mapMovToDTO(mov);
    }

    public List<MovimentacaoDTO> listarMovimentacoes(Long produtoId) {
        return movimentacaoRepository.findByProdutoIdOrderByDataHoraDesc(produtoId).stream()
                .map(this::mapMovToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public void deletar(Long id) {
        if (!produtoRepository.existsById(id)) {
            throw new ResourceNotFoundException("Produto não encontrado no estoque");
        }
        produtoRepository.deleteById(id);
    }

    private void verificarAlertaEstoqueBaixo(Produto p) {
        if (p.getQuantidade().compareTo(p.getQuantidadeMinima()) <= 0) {
            notificationService.criarENotificar(
                    "Alerta de Estoque Baixo: " + p.getNome(),
                    "O produto " + p.getNome() + " atingiu o estoque mínimo de " + p.getQuantidadeMinima() + " " + p.getUnidade() + " (Atual: " + p.getQuantidade() + ")",
                    Notificacao.TipoNotificacao.ESTOQUE_BAIXO,
                    "/estoque?busca=" + p.getNome()
            );
        }
    }

    public ProdutoDTO mapToDTO(Produto p) {
        boolean estoqueBaixo = p.getQuantidade().compareTo(p.getQuantidadeMinima()) <= 0;
        return ProdutoDTO.builder()
                .id(p.getId())
                .nome(p.getNome())
                .categoria(p.getCategoria())
                .fornecedor(p.getFornecedor())
                .codigoBarras(p.getCodigoBarras())
                .quantidade(p.getQuantidade())
                .quantidadeMinima(p.getQuantidadeMinima())
                .valorCompra(p.getValorCompra())
                .valorVenda(p.getValorVenda())
                .localizacao(p.getLocalizacao())
                .unidade(p.getUnidade())
                .estoqueBaixo(estoqueBaixo)
                .criadoEm(p.getCriadoEm())
                .atualizadoEm(p.getAtualizadoEm())
                .build();
    }

    private MovimentacaoDTO mapMovToDTO(MovimentacaoEstoque m) {
        return MovimentacaoDTO.builder()
                .id(m.getId())
                .produtoId(m.getProduto().getId())
                .nomeProduto(m.getProduto().getNome())
                .tipo(m.getTipo())
                .quantidade(m.getQuantidade())
                .quantidadeAnterior(m.getQuantidadeAnterior())
                .quantidadeNova(m.getQuantidadeNova())
                .motivo(m.getMotivo())
                .usuarioNome(m.getUsuario() != null ? m.getUsuario().getNome() : "Sistema")
                .dataHora(m.getDataHora())
                .build();
    }
}
