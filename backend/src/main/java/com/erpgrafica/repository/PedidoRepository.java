package com.erpgrafica.repository;

import com.erpgrafica.domain.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    Optional<Pedido> findByNumeroPedido(String numeroPedido);
    Optional<Pedido> findByQrcodeToken(String qrcodeToken);

    List<Pedido> findByFuncionarioResponsavelId(Long funcionarioId);
    List<Pedido> findByClienteId(Long clienteId);
    List<Pedido> findByStatus(Pedido.StatusPedido status);

    @Query("SELECT p FROM Pedido p WHERE p.prazo < :agora AND p.status NOT IN ('PRONTO', 'ENTREGUE', 'CANCELADO')")
    List<Pedido> findPedidosAtrasados(@Param("agora") LocalDateTime agora);

    @Query("SELECT COUNT(p) FROM Pedido p WHERE p.status NOT IN ('PRONTO', 'ENTREGUE', 'CANCELADO')")
    long countEmAndamento();

    @Query("SELECT COUNT(p) FROM Pedido p WHERE p.status = 'ENTREGUE' OR p.status = 'PRONTO'")
    long countConcluidos();

    @Query("SELECT p FROM Pedido p WHERE " +
           "p.numeroPedido LIKE CONCAT('%', :busca, '%') OR " +
           "LOWER(p.cliente.nome) LIKE LOWER(CONCAT('%', :busca, '%')) OR " +
           "LOWER(p.descricao) LIKE LOWER(CONCAT('%', :busca, '%'))")
    List<Pedido> pesquisarGeral(@Param("busca") String busca);

    @Query("SELECT pi.servico.nome, SUM(pi.quantidade) as total FROM PedidoItem pi GROUP BY pi.servico.nome ORDER BY total DESC")
    List<Object[]> findServicosMaisVendidos();
}
