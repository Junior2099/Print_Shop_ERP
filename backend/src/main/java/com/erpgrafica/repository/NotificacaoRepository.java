package com.erpgrafica.repository;

import com.erpgrafica.domain.Notificacao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificacaoRepository extends JpaRepository<Notificacao, Long> {
    List<Notificacao> findByLidaFalseOrderByCriadoEmDesc();
    List<Notificacao> findTop20ByOrderByCriadoEmDesc();
}
