package com.erpgrafica.repository;

import com.erpgrafica.domain.Produto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    Optional<Produto> findByCodigoBarras(String codigoBarras);

    @Query("SELECT p FROM Produto p WHERE p.quantidade <= p.quantidadeMinima")
    List<Produto> findProdutosComEstoqueBaixo();

    @Query("SELECT p FROM Produto p WHERE " +
           "LOWER(p.nome) LIKE LOWER(CONCAT('%', :busca, '%')) OR " +
           "LOWER(p.categoria) LIKE LOWER(CONCAT('%', :busca, '%')) OR " +
           "p.codigoBarras LIKE CONCAT('%', :busca, '%')")
    List<Produto> pesquisarGeral(@Param("busca") String busca);
}
