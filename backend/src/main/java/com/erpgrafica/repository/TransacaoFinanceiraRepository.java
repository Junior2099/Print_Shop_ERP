package com.erpgrafica.repository;

import com.erpgrafica.domain.TransacaoFinanceira;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface TransacaoFinanceiraRepository extends JpaRepository<TransacaoFinanceira, Long> {

    List<TransacaoFinanceira> findByDataVencimentoBetween(LocalDate inicio, LocalDate fim);
    
    List<TransacaoFinanceira> findByTipoAndDataVencimentoBetween(
            TransacaoFinanceira.TipoTransacao tipo, LocalDate inicio, LocalDate fim);

    @Query("SELECT SUM(t.valor) FROM TransacaoFinanceira t WHERE t.tipo = 'RECEITA' AND t.status = 'PAGO' AND t.dataPagamento BETWEEN :inicio AND :fim")
    BigDecimal somarReceitasPagas(@Param("inicio") LocalDate inicio, @Param("fim") LocalDate fim);

    @Query("SELECT SUM(t.valor) FROM TransacaoFinanceira t WHERE t.tipo = 'DESPESA' AND t.status = 'PAGO' AND t.dataPagamento BETWEEN :inicio AND :fim")
    BigDecimal somarDespesasPagas(@Param("inicio") LocalDate inicio, @Param("fim") LocalDate fim);

    @Query("SELECT t FROM TransacaoFinanceira t WHERE t.dataVencimento < :hoje AND t.status = 'PENDENTE'")
    List<TransacaoFinanceira> findContasVencidas(@Param("hoje") LocalDate hoje);
}
