package com.erpgrafica.repository;

import com.erpgrafica.domain.PedidoHistorico;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PedidoHistoricoRepository extends JpaRepository<PedidoHistorico, Long> {
    List<PedidoHistorico> findByPedidoIdOrderByDataHoraDesc(Long pedidoId);
}
