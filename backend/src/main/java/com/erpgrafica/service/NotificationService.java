package com.erpgrafica.service;

import com.erpgrafica.domain.Notificacao;
import com.erpgrafica.dto.NotificacaoDTO;
import com.erpgrafica.repository.NotificacaoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificacaoRepository notificacaoRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @Transactional
    public NotificacaoDTO criarENotificar(String titulo, String mensagem, Notificacao.TipoNotificacao tipo, String link) {
        Notificacao notificacao = Notificacao.builder()
                .titulo(titulo)
                .mensagem(mensagem)
                .tipo(tipo)
                .lida(false)
                .link(link)
                .criadoEm(LocalDateTime.now())
                .build();

        notificacao = notificacaoRepository.save(notificacao);

        NotificacaoDTO dto = mapToDTO(notificacao);

        // Enviar via WebSocket para o frontend
        try {
            messagingTemplate.convertAndSend("/topic/notificacoes", dto);
        } catch (Exception ignored) {
        }

        return dto;
    }

    public List<NotificacaoDTO> listarNaoLidas() {
        return notificacaoRepository.findByLidaFalseOrderByCriadoEmDesc()
                .stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public List<NotificacaoDTO> listarRecentes() {
        return notificacaoRepository.findTop20ByOrderByCriadoEmDesc()
                .stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Transactional
    public void marcarComoLida(Long id) {
        notificacaoRepository.findById(id).ifPresent(n -> {
            n.setLida(true);
            notificacaoRepository.save(n);
        });
    }

    private NotificacaoDTO mapToDTO(Notificacao n) {
        return NotificacaoDTO.builder()
                .id(n.getId())
                .titulo(n.getTitulo())
                .mensagem(n.getMensagem())
                .tipo(n.getTipo())
                .lida(n.getLida())
                .link(n.getLink())
                .criadoEm(n.getCriadoEm())
                .build();
    }
}
