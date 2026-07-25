package com.erpgrafica.controller;

import com.erpgrafica.dto.PedidoDTO;
import com.erpgrafica.service.PedidoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pedidos")
@RequiredArgsConstructor
@Tag(name = "Pedidos", description = "Criação, ciclo de vida de status, QR Code e acompanhamento de pedidos")
public class PedidoController {

    private final PedidoService pedidoService;

    @GetMapping
    @Operation(summary = "Listar pedidos com filtro de busca")
    public ResponseEntity<List<PedidoDTO>> listar(@RequestParam(required = false) String busca) {
        return ResponseEntity.ok(pedidoService.pesquisar(busca));
    }

    @GetMapping("/meus-pedidos")
    @Operation(summary = "Listar pedidos atribuídos ao funcionário logado")
    public ResponseEntity<List<PedidoDTO>> listarMeusPedidos(@RequestParam Long funcionarioId) {
        return ResponseEntity.ok(pedidoService.listarPorFuncionario(funcionarioId));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar pedido por ID com itens e histórico completo de alterações")
    public ResponseEntity<PedidoDTO> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(pedidoService.buscarPorId(id));
    }

    @GetMapping("/qrcode/{token}")
    @Operation(summary = "Acompanhar status do pedido publicamente através do QR Code")
    public ResponseEntity<PedidoDTO> buscarPorQrCode(@PathVariable String token) {
        return ResponseEntity.ok(pedidoService.buscarPorQrCode(token));
    }

    @PostMapping
    @Operation(summary = "Criar novo pedido na gráfica com baixa de estoque e notificação WhatsApp")
    public ResponseEntity<PedidoDTO> criarPedido(@Valid @RequestBody PedidoDTO dto, Authentication auth) {
        String username = auth != null ? auth.getName() : "admin";
        return ResponseEntity.ok(pedidoService.criarPedido(dto, username));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Alterar status do pedido com registro automático de Usuário, Data, Hora e Observação")
    public ResponseEntity<PedidoDTO> atualizarStatus(
            @PathVariable Long id,
            @Valid @RequestBody PedidoDTO.StatusUpdateRequest request,
            Authentication auth) {
        String username = auth != null ? auth.getName() : "admin";
        return ResponseEntity.ok(pedidoService.atualizarStatus(id, request, username));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Excluir pedido pelo ID")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        pedidoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
