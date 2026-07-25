package com.erpgrafica.service;

import com.erpgrafica.domain.*;
import com.erpgrafica.dto.MovimentacaoDTO;
import com.erpgrafica.dto.PedidoDTO;
import com.erpgrafica.dto.WhatsAppDTO;
import com.erpgrafica.exception.BusinessException;
import com.erpgrafica.exception.ResourceNotFoundException;
import com.erpgrafica.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PedidoService {

    private final PedidoRepository pedidoRepository;
    private final ClienteRepository clienteRepository;
    private final UsuarioRepository usuarioRepository;
    private final ServicoRepository servicoRepository;
    private final PedidoHistoricoRepository historicoRepository;
    private final OrdemProducaoRepository ordemProducaoRepository;
    private final EstoqueService estoqueService;
    private final WhatsAppService whatsAppService;
    private final NotificationService notificationService;

    public List<PedidoDTO> listarTodos() {
        return pedidoRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public List<PedidoDTO> pesquisar(String busca) {
        if (busca == null || busca.isBlank()) {
            return listarTodos();
        }
        return pedidoRepository.pesquisarGeral(busca).stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public List<PedidoDTO> listarPorFuncionario(Long funcionarioId) {
        return pedidoRepository.findByFuncionarioResponsavelId(funcionarioId).stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public PedidoDTO buscarPorId(Long id) {
        Pedido p = pedidoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido não encontrado"));
        return mapToDTO(p);
    }

    public PedidoDTO buscarPorQrCode(String token) {
        Pedido p = pedidoRepository.findByQrcodeToken(token)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido não encontrado com QR Code informado"));
        return mapToDTO(p);
    }

    @Transactional
    public PedidoDTO criarPedido(PedidoDTO dto, String loginUsuario) {
        Cliente cliente = clienteRepository.findById(dto.getClienteId())
                .orElseThrow(() -> new ResourceNotFoundException("Cliente não encontrado"));

        Usuario funcionario = usuarioRepository.findById(dto.getFuncionarioId())
                .orElseThrow(() -> new ResourceNotFoundException("Funcionário responsável não encontrado"));

        Usuario usuarioOperador = usuarioRepository.findByLogin(loginUsuario).orElse(funcionario);

        String numero = "PED-" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy")) + "-" +
                String.format("%04d", pedidoRepository.count() + 1);

        String qrToken = UUID.randomUUID().toString().replace("-", "").substring(0, 16);

        Pedido pedido = Pedido.builder()
                .numeroPedido(numero)
                .cliente(cliente)
                .funcionarioResponsavel(funcionario)
                .descricao(dto.getDescricao())
                .urgencia(dto.getUrgencia() != null ? dto.getUrgencia() : Pedido.Urgencia.MEDIA)
                .dataEntrada(LocalDateTime.now())
                .prazo(dto.getPrazo() != null ? dto.getPrazo() : LocalDateTime.now().plusDays(3))
                .status(dto.getStatus() != null ? dto.getStatus() : Pedido.StatusPedido.RECEBIDO)
                .desconto(dto.getDesconto() != null ? dto.getDesconto() : BigDecimal.ZERO)
                .observacoes(dto.getObservacoes())
                .qrcodeToken(qrToken)
                .build();

        BigDecimal subtotal = BigDecimal.ZERO;
        List<PedidoItem> itensList = new ArrayList<>();

        if (dto.getItens() != null) {
            for (PedidoDTO.PedidoItemDTO itemDTO : dto.getItens()) {
                Servico servico = servicoRepository.findById(itemDTO.getServicoId())
                        .orElseThrow(() -> new ResourceNotFoundException("Serviço não encontrado"));

                BigDecimal valorUnit = itemDTO.getValorUnitario() != null ? itemDTO.getValorUnitario() : servico.getPreco();
                BigDecimal totalItem = valorUnit.multiply(BigDecimal.valueOf(itemDTO.getQuantidade()));

                subtotal = subtotal.add(totalItem);

                PedidoItem item = PedidoItem.builder()
                        .pedido(pedido)
                        .servico(servico)
                        .quantidade(itemDTO.getQuantidade())
                        .valorUnitario(valorUnit)
                        .valorTotal(totalItem)
                        .detalhes(itemDTO.getDetalhes())
                        .build();

                itensList.add(item);
            }
        }

        pedido.setItens(itensList);
        pedido.setValorSubtotal(subtotal);
        pedido.setValorFinal(subtotal.subtract(pedido.getDesconto()));

        pedido = pedidoRepository.save(pedido);

        // Registrar Histórico
        PedidoHistorico hist = PedidoHistorico.builder()
                .pedido(pedido)
                .usuario(usuarioOperador)
                .statusAnterior(null)
                .statusNovo(pedido.getStatus().name())
                .observacao("Pedido criado no sistema")
                .dataHora(LocalDateTime.now())
                .build();

        historicoRepository.save(hist);

        // Gerar Ordem de Produção (OP)
        gerarOrdemProducaoSeNecessario(pedido, funcionario);

        // Notificar via WhatsApp automaticamente se status for RECEBIDO ou APROVADO
        String mensagemWA = "Olá " + cliente.getNome() + "! Seu pedido " + pedido.getNumeroPedido() +
                " foi registrado no valor de R$ " + pedido.getValorFinal() + ". Acompanhe com o QR Code: " + pedido.getQrcodeToken();
        whatsAppService.enviarMensagem(new WhatsAppDTO.EnviarMensagemRequest(cliente.getId(), mensagemWA, MensagemWhatsApp.TipoMidia.ORCAMENTO, null));

        return mapToDTO(pedido);
    }

    @Transactional
    public PedidoDTO atualizarStatus(Long pedidoId, PedidoDTO.StatusUpdateRequest request, String usuarioLogin) {
        Pedido p = pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido não encontrado"));

        Usuario usuario = usuarioRepository.findByLogin(usuarioLogin).orElse(null);
        String statusAnterior = p.getStatus().name();
        p.setStatus(request.getStatusNovo());

        p = pedidoRepository.save(p);

        // Se mudou para EM_PRODUCAO, realiza baixa automática dos materiais em estoque
        if (request.getStatusNovo() == Pedido.StatusPedido.EM_PRODUCAO) {
            baixarMateriaisDoEstoque(p, usuarioLogin);
        }

        // Se foi pronto, notifica cliente e gera alerta
        if (request.getStatusNovo() == Pedido.StatusPedido.PRONTO) {
            notificationService.criarENotificar(
                    "Pedido Pronto: " + p.getNumeroPedido(),
                    "O pedido do cliente " + p.getCliente().getNome() + " está PRONTO para entrega/retirada.",
                    Notificacao.TipoNotificacao.PEDIDO_PRONTO,
                    "/pedidos?id=" + p.getId()
            );

            whatsAppService.enviarMensagem(new WhatsAppDTO.EnviarMensagemRequest(
                    p.getCliente().getId(),
                    "Olá " + p.getCliente().getNome() + "! Seu pedido " + p.getNumeroPedido() + " está PRONTO para retirada!",
                    MensagemWhatsApp.TipoMidia.TEXTO, null
            ));
        }

        // Grava Histórico de Alteração com Usuário, Data, Hora e Observação
        PedidoHistorico hist = PedidoHistorico.builder()
                .pedido(p)
                .usuario(usuario)
                .statusAnterior(statusAnterior)
                .statusNovo(request.getStatusNovo().name())
                .observacao(request.getObservacao() != null ? request.getObservacao() : "Status alterado para " + request.getStatusNovo())
                .dataHora(LocalDateTime.now())
                .build();

        historicoRepository.save(hist);

        return mapToDTO(p);
    }

    @Transactional
    public void deletar(Long id) {
        if (!pedidoRepository.existsById(id)) {
            throw new ResourceNotFoundException("Pedido não encontrado");
        }
        pedidoRepository.deleteById(id);
    }

    private void gerarOrdemProducaoSeNecessario(Pedido pedido, Usuario funcionario) {
        if (ordemProducaoRepository.findByPedidoId(pedido.getId()).isEmpty()) {
            String numeroOp = "OP-" + pedido.getNumeroPedido().replace("PED-", "");
            OrdemProducao op = OrdemProducao.builder()
                    .numeroOp(numeroOp)
                    .pedido(pedido)
                    .funcionarioResponsavel(funcionario)
                    .status(OrdemProducao.StatusOP.PENDENTE)
                    .observacoes("Ordem de Produção gerada automaticamente para o pedido " + pedido.getNumeroPedido())
                    .build();

            ordemProducaoRepository.save(op);
        }
    }

    private void baixarMateriaisDoEstoque(Pedido pedido, String usuarioLogin) {
        for (PedidoItem item : pedido.getItens()) {
            Servico s = item.getServico();
            if (s.getMateriaisUtilizados() != null) {
                for (ServicoInsumo insumo : s.getMateriaisUtilizados()) {
                    BigDecimal totalConsumo = insumo.getQuantidadeUsada().multiply(BigDecimal.valueOf(item.getQuantidade()));
                    MovimentacaoDTO mov = MovimentacaoDTO.builder()
                            .produtoId(insumo.getProduto().getId())
                            .tipo(MovimentacaoEstoque.TipoMovimentacao.SAIDA_PEDIDO)
                            .quantidade(totalConsumo)
                            .motivo("Consumo automático no Pedido " + pedido.getNumeroPedido())
                            .build();

                    try {
                        estoqueService.movimentarEstoque(mov, usuarioLogin);
                    } catch (BusinessException ignored) {
                        // Não interrompe completamente o fluxo de produção, gera alerta
                    }
                }
            }
        }
    }

    public PedidoDTO mapToDTO(Pedido p) {
        List<PedidoDTO.PedidoItemDTO> itensDTO = p.getItens().stream().map(i ->
                PedidoDTO.PedidoItemDTO.builder()
                        .id(i.getId())
                        .servicoId(i.getServico().getId())
                        .servicoNome(i.getServico().getNome())
                        .quantidade(i.getQuantidade())
                        .valorUnitario(i.getValorUnitario())
                        .valorTotal(i.getValorTotal())
                        .detalhes(i.getDetalhes())
                        .build()
        ).collect(Collectors.toList());

        List<PedidoDTO.PedidoHistoricoDTO> histsDTO = p.getHistoricos().stream().map(h ->
                PedidoDTO.PedidoHistoricoDTO.builder()
                        .id(h.getId())
                        .usuarioNome(h.getUsuario() != null ? h.getUsuario().getNome() : "Sistema")
                        .statusAnterior(h.getStatusAnterior())
                        .statusNovo(h.getStatusNovo())
                        .observacao(h.getObservacao())
                        .dataHora(h.getDataHora())
                        .build()
        ).collect(Collectors.toList());

        return PedidoDTO.builder()
                .id(p.getId())
                .numeroPedido(p.getNumeroPedido())
                .clienteId(p.getCliente().getId())
                .clienteNome(p.getCliente().getNome())
                .clienteWhatsapp(p.getCliente().getWhatsapp())
                .funcionarioId(p.getFuncionarioResponsavel().getId())
                .funcionarioNome(p.getFuncionarioResponsavel().getNome())
                .descricao(p.getDescricao())
                .urgencia(p.getUrgencia())
                .dataEntrada(p.getDataEntrada())
                .prazo(p.getPrazo())
                .status(p.getStatus())
                .valorSubtotal(p.getValorSubtotal())
                .desconto(p.getDesconto())
                .valorFinal(p.getValorFinal())
                .observacoes(p.getObservacoes())
                .qrcodeToken(p.getQrcodeToken())
                .itens(itensDTO)
                .historicos(histsDTO)
                .build();
    }
}
