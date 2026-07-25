package com.erpgrafica.repository;

import com.erpgrafica.domain.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, Long> {
    Optional<Cliente> findByWhatsapp(String whatsapp);

    @Query("SELECT c FROM Cliente c WHERE " +
           "LOWER(c.nome) LIKE LOWER(CONCAT('%', :busca, '%')) OR " +
           "c.cpfCnpj LIKE CONCAT('%', :busca, '%') OR " +
           "c.telefone LIKE CONCAT('%', :busca, '%') OR " +
           "c.whatsapp LIKE CONCAT('%', :busca, '%') OR " +
           "LOWER(c.email) LIKE LOWER(CONCAT('%', :busca, '%'))")
    List<Cliente> pesquisarGeral(@Param("busca") String busca);
}
