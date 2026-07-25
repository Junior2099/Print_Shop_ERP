package com.erpgrafica.repository;

import com.erpgrafica.domain.ConversaWhatsApp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ConversaWhatsAppRepository extends JpaRepository<ConversaWhatsApp, Long> {
    Optional<ConversaWhatsApp> findByClienteId(Long clienteId);
    Optional<ConversaWhatsApp> findByNumeroWhatsapp(String numeroWhatsapp);
}
