package com.erpgrafica.repository;

import com.erpgrafica.domain.OpMaterial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OpMaterialRepository extends JpaRepository<OpMaterial, Long> {
    List<OpMaterial> findByOrdemProducaoId(Long ordemProducaoId);
}
