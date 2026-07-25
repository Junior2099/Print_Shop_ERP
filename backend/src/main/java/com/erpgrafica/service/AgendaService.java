package com.erpgrafica.service;

import com.erpgrafica.domain.AgendaEvento;
import com.erpgrafica.dto.AgendaDTO;
import com.erpgrafica.exception.ResourceNotFoundException;
import com.erpgrafica.repository.AgendaEventoRepository;
import com.erpgrafica.repository.PedidoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AgendaService {

    private final AgendaEventoRepository agendaRepository;
    private final PedidoRepository pedidoRepository;

    public List<AgendaDTO> listarEventos(LocalDateTime inicio, LocalDateTime fim) {
        if (inicio == null) inicio = LocalDateTime.now().minusDays(15);
        if (fim == null) fim = LocalDateTime.now().plusDays(30);

        return agendaRepository.findByDataHoraInicioBetweenOrderByDataHoraInicioAsc(inicio, fim).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public AgendaDTO salvar(AgendaDTO dto) {
        AgendaEvento e;
        if (dto.getId() != null) {
            e = agendaRepository.findById(dto.getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Evento da agenda não encontrado"));
        } else {
            e = new AgendaEvento();
        }

        e.setTitulo(dto.getTitulo());
        e.setDescricao(dto.getDescricao());
        e.setTipo(dto.getTipo());
        e.setDataHoraInicio(dto.getDataHoraInicio());
        e.setDataHoraFim(dto.getDataHoraFim());
        e.setConcluido(dto.getConcluido() != null ? dto.getConcluido() : false);

        if (dto.getPedidoId() != null) {
            e.setPedido(pedidoRepository.findById(dto.getPedidoId()).orElse(null));
        }

        e = agendaRepository.save(e);
        return mapToDTO(e);
    }

    @Transactional
    public void alternarConcluido(Long id) {
        AgendaEvento e = agendaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Evento não encontrado"));
        e.setConcluido(!e.getConcluido());
        agendaRepository.save(e);
    }

    public AgendaDTO mapToDTO(AgendaEvento e) {
        return AgendaDTO.builder()
                .id(e.getId())
                .titulo(e.getTitulo())
                .descricao(e.getDescricao())
                .tipo(e.getTipo())
                .dataHoraInicio(e.getDataHoraInicio())
                .dataHoraFim(e.getDataHoraFim())
                .pedidoId(e.getPedido() != null ? e.getPedido().getId() : null)
                .concluido(e.getConcluido())
                .build();
    }
}
