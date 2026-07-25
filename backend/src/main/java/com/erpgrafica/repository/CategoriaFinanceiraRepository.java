package com.erpgrafica.repository;

import com.erpgrafica.domain.CategoriaFinanceira;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CategoriaFinanceiraRepository extends JpaRepository<CategoriaFinanceira, Long> {
    List<CategoriaFinanceira> findByTipo(CategoriaFinanceira.TipoCategoria tipo);
}
