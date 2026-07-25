package com.erpgrafica.repository;

import com.erpgrafica.domain.OrdemProducao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrdemProducaoRepository extends JpaRepository<OrdemProducao, Long> {
    Optional<OrdemProducao> findByNumeroOp(String numeroOp);
    Optional<OrdemProducao> findByPedidoId(Long pedidoId);
    List<OrdemProducao> findByFuncionarioResponsavelId(Long funcionarioId);
    List<OrdemProducao> findByStatus(OrdemProducao.StatusOP status);
}
