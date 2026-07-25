package com.erpgrafica.repository;

import com.erpgrafica.domain.MensagemWhatsApp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MensagemWhatsAppRepository extends JpaRepository<MensagemWhatsApp, Long> {
    List<MensagemWhatsApp> findByConversaIdOrderByDataHoraAsc(Long conversaId);
}
