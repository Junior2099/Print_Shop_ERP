package com.erpgrafica.controller;

import com.erpgrafica.dto.WhatsAppDTO;
import com.erpgrafica.service.WhatsAppService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/whatsapp")
@RequiredArgsConstructor
@Tag(name = "WhatsApp Integration", description = "Envio, recebimento de mensagens, orçamentos, imagens e PDFs")
public class WhatsAppController {

    private final WhatsAppService whatsAppService;

    @GetMapping("/conversas")
    @Operation(summary = "Listar todas as conversas vinculadas aos clientes")
    public ResponseEntity<List<WhatsAppDTO.ConversaDTO>> listarConversas() {
        return ResponseEntity.ok(whatsAppService.listarConversas());
    }

    @GetMapping("/conversas/cliente/{clienteId}")
    @Operation(summary = "Obter ou abrir conversa de um cliente específico")
    public ResponseEntity<WhatsAppDTO.ConversaDTO> obterConversaCliente(@PathVariable Long clienteId) {
        return ResponseEntity.ok(whatsAppService.obterOuCriarConversa(clienteId));
    }

    @GetMapping("/conversas/{conversaId}/mensagens")
    @Operation(summary = "Listar histórico de mensagens da conversa")
    public ResponseEntity<List<WhatsAppDTO.MensagemDTO>> listarMensagens(@PathVariable Long conversaId) {
        return ResponseEntity.ok(whatsAppService.listarMensagens(conversaId));
    }

    @PostMapping("/enviar")
    @Operation(summary = "Enviar mensagem de texto, imagem, PDF ou orçamento para o cliente no WhatsApp")
    public ResponseEntity<WhatsAppDTO.MensagemDTO> enviarMensagem(@RequestBody WhatsAppDTO.EnviarMensagemRequest req) {
        return ResponseEntity.ok(whatsAppService.enviarMensagem(req));
    }

    @PostMapping("/simular-recebimento")
    @Operation(summary = "Simular recebimento de mensagem enviada pelo cliente no WhatsApp")
    public ResponseEntity<WhatsAppDTO.MensagemDTO> simularRecebimento(@RequestParam Long clienteId, @RequestParam String conteudo) {
        return ResponseEntity.ok(whatsAppService.receberMensagemSimulada(clienteId, conteudo));
    }

    // =========================================================================
    // ENDPOINTS PARA INTEGRAÇÃO COM WHATSAPP BUSINESS API REAIS (META / WEBHOOK)
    // =========================================================================

    @GetMapping("/webhook")
    @Operation(summary = "Validação do Webhook Oficial do WhatsApp Business API (Meta)")
    public ResponseEntity<String> validarWebhook(
            @RequestParam("hub.mode") String mode,
            @RequestParam("hub.verify_token") String token,
            @RequestParam("hub.challenge") String challenge) {
        if ("subscribe".equals(mode) && "grafica_token_seguro".equals(token)) {
            return ResponseEntity.ok(challenge);
        }
        return ResponseEntity.status(403).build();
    }

    @PostMapping("/webhook")
    @Operation(summary = "Recebimento em tempo real de mensagens REAIS enviadas pelos clientes no WhatsApp")
    public ResponseEntity<Void> receberWebhookMeta(@RequestBody String payload) {
        whatsAppService.processarWebhookMetaReal(payload);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/qrcode")
    @Operation(summary = "Obter QR Code para parear o WhatsApp Business da loja (+5511989919526)")
    public ResponseEntity<String> obterQrCode() {
        return ResponseEntity.ok(whatsAppService.obterQrCodeConexao());
    }

    @GetMapping("/status-conexao")
    @Operation(summary = "Verificar se o WhatsApp Business (+5511989919526) está pareado e online")
    public ResponseEntity<String> obterStatus() {
        return ResponseEntity.ok(whatsAppService.obterStatusConexao());
    }
}
