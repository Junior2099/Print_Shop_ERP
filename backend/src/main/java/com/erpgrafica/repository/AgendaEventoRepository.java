package com.erpgrafica.repository;

import com.erpgrafica.domain.AgendaEvento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AgendaEventoRepository extends JpaRepository<AgendaEvento, Long> {
    List<AgendaEvento> findByDataHoraInicioBetweenOrderByDataHoraInicioAsc(LocalDateTime inicio, LocalDateTime fim);
    List<AgendaEvento> findByConcluidoFalse();
}
