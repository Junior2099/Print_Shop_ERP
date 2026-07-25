package com.erpgrafica.repository;

import com.erpgrafica.domain.Servico;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ServicoRepository extends JpaRepository<Servico, Long> {
    List<Servico> findByAtivoTrue();
    
    @Query("SELECT s FROM Servico s WHERE " +
           "LOWER(s.nome) LIKE LOWER(CONCAT('%', :busca, '%')) OR " +
           "LOWER(s.categoria) LIKE LOWER(CONCAT('%', :busca, '%'))")
    List<Servico> pesquisarGeral(@Param("busca") String busca);
}
