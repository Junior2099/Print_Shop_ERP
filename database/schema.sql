-- ============================================================================
-- SCRIPT DDL: ERP GRÁFICA RÁPIDA (MySQL 8.0+)
-- Arquitetura e Modelagem de Dados
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `erp_grafica` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `erp_grafica`;

-- Desativar verificação de FK durante criação das tabelas
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------------------------------------------------------
-- 1. TABELA: perfis (Roles RBAC)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `perfis`;
CREATE TABLE `perfis` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `nome` VARCHAR(50) NOT NULL UNIQUE,
    `descricao` VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. TABELA: usuarios (Funcionários / Administradores / Gerentes)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `usuarios`;
CREATE TABLE `usuarios` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `nome` VARCHAR(120) NOT NULL,
    `telefone` VARCHAR(20),
    `cargo` VARCHAR(80) NOT NULL,
    `login` VARCHAR(60) NOT NULL UNIQUE,
    `senha` VARCHAR(255) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT TRUE,
    `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `atualizado_em` DATETIME ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_usuario_login` (`login`),
    INDEX `idx_usuario_ativo` (`ativo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- M2M Usuarios x Perfis
DROP TABLE IF EXISTS `usuario_perfis`;
CREATE TABLE `usuario_perfis` (
    `usuario_id` BIGINT NOT NULL,
    `perfil_id` BIGINT NOT NULL,
    PRIMARY KEY (`usuario_id`, `perfil_id`),
    CONSTRAINT `fk_uprof_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_uprof_perfil` FOREIGN KEY (`perfil_id`) REFERENCES `perfis` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. TABELA: clientes
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `clientes`;
CREATE TABLE `clientes` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `nome` VARCHAR(150) NOT NULL,
    `cpf_cnpj` VARCHAR(20),
    `telefone` VARCHAR(20),
    `whatsapp` VARCHAR(20) NOT NULL,
    `email` VARCHAR(100),
    `endereco` VARCHAR(255),
    `cep` VARCHAR(10),
    `cidade` VARCHAR(100),
    `estado` VARCHAR(2),
    `observacoes` TEXT,
    `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `atualizado_em` DATETIME ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_cliente_nome` (`nome`),
    INDEX `idx_cliente_whatsapp` (`whatsapp`),
    INDEX `idx_cliente_cpf_cnpj` (`cpf_cnpj`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. TABELA: produtos (Estoque de Insumos e Produtos Prontos)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `produtos`;
CREATE TABLE `produtos` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `nome` VARCHAR(150) NOT NULL,
    `categoria` VARCHAR(80) NOT NULL,
    `fornecedor` VARCHAR(120),
    `codigo_barras` VARCHAR(60) UNIQUE,
    `quantidade` DECIMAL(12,3) NOT NULL DEFAULT 0.000,
    `quantidade_minima` DECIMAL(12,3) NOT NULL DEFAULT 0.000,
    `valor_compra` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    `valor_venda` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    `localizacao` VARCHAR(100),
    `unidade` VARCHAR(20) NOT NULL DEFAULT 'UN',
    `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `atualizado_em` DATETIME ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_produto_nome` (`nome`),
    INDEX `idx_produto_categoria` (`categoria`),
    INDEX `idx_produto_codigo_barras` (`codigo_barras`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Movimentações de Estoque
DROP TABLE IF EXISTS `movimentacoes_estoque`;
CREATE TABLE `movimentacoes_estoque` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `produto_id` BIGINT NOT NULL,
    `tipo` ENUM('ENTRADA', 'SAIDA_MANUAL', 'SAIDA_PEDIDO', 'AJUSTE') NOT NULL,
    `quantidade` DECIMAL(12,3) NOT NULL,
    `quantidade_anterior` DECIMAL(12,3) NOT NULL,
    `quantidade_nova` DECIMAL(12,3) NOT NULL,
    `motivo` VARCHAR(255),
    `usuario_id` BIGINT,
    `data_hora` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_mov_produto` FOREIGN KEY (`produto_id`) REFERENCES `produtos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_mov_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. TABELA: servicos (Catálogo de Serviços)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `servicos`;
CREATE TABLE `servicos` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `nome` VARCHAR(150) NOT NULL,
    `descricao` TEXT,
    `preco` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    `tempo_medio_minutos` INT NOT NULL DEFAULT 30,
    `categoria` VARCHAR(80) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT TRUE,
    `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `atualizado_em` DATETIME ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_servico_nome` (`nome`),
    INDEX `idx_servico_categoria` (`categoria`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Materiais consumidos por serviço (Receita/BOM do serviço)
DROP TABLE IF EXISTS `servico_insumos`;
CREATE TABLE `servico_insumos` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `servico_id` BIGINT NOT NULL,
    `produto_id` BIGINT NOT NULL,
    `quantidade_usada` DECIMAL(12,3) NOT NULL DEFAULT 1.000,
    CONSTRAINT `fk_si_servico` FOREIGN KEY (`servico_id`) REFERENCES `servicos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_si_produto` FOREIGN KEY (`produto_id`) REFERENCES `produtos` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 6. TABELA: pedidos
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `pedidos`;
CREATE TABLE `pedidos` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `numero_pedido` VARCHAR(30) NOT NULL UNIQUE,
    `cliente_id` BIGINT NOT NULL,
    `funcionario_id` BIGINT NOT NULL,
    `descricao` TEXT,
    `urgencia` ENUM('BAIXA', 'MEDIA', 'ALTA', 'URGENTE') NOT NULL DEFAULT 'MEDIA',
    `data_entrada` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `prazo` DATETIME NOT NULL,
    `status` ENUM('RECEBIDO', 'EM_ORCAMENTO', 'AGUARDANDO_APROVACAO', 'APROVADO', 'EM_PRODUCAO', 'AGUARDANDO_MATERIAL', 'PRONTO', 'ENTREGUE', 'CANCELADO') NOT NULL DEFAULT 'RECEBIDO',
    `valor_subtotal` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    `desconto` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    `valor_final` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    `observacoes` TEXT,
    `qrcode_token` VARCHAR(100),
    `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `atualizado_em` DATETIME ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT `fk_pedido_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `clientes` (`id`),
    CONSTRAINT `fk_pedido_funcionario` FOREIGN KEY (`funcionario_id`) REFERENCES `usuarios` (`id`),
    INDEX `idx_pedido_numero` (`numero_pedido`),
    INDEX `idx_pedido_status` (`status`),
    INDEX `idx_pedido_prazo` (`prazo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Itens do Pedido
DROP TABLE IF EXISTS `pedido_itens`;
CREATE TABLE `pedido_itens` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `pedido_id` BIGINT NOT NULL,
    `servico_id` BIGINT NOT NULL,
    `quantidade` INT NOT NULL DEFAULT 1,
    `valor_unitario` DECIMAL(12,2) NOT NULL,
    `valor_total` DECIMAL(12,2) NOT NULL,
    `detalhes` TEXT,
    CONSTRAINT `fk_pi_pedido` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_pi_servico` FOREIGN KEY (`servico_id`) REFERENCES `servicos` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Anexos do Pedido
DROP TABLE IF EXISTS `pedido_anexos`;
CREATE TABLE `pedido_anexos` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `pedido_id` BIGINT NOT NULL,
    `nome_arquivo` VARCHAR(255) NOT NULL,
    `tipo_mime` VARCHAR(100) NOT NULL,
    `caminho_arquivo` VARCHAR(500) NOT NULL,
    `tamanho_bytes` BIGINT NOT NULL,
    `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_pa_pedido` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Historico / Auditoria do Pedido
DROP TABLE IF EXISTS `pedido_historico`;
CREATE TABLE `pedido_historico` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `pedido_id` BIGINT NOT NULL,
    `usuario_id` BIGINT,
    `status_anterior` VARCHAR(50),
    `status_novo` VARCHAR(50) NOT NULL,
    `observacao` VARCHAR(500),
    `data_hora` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_ph_pedido` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_ph_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 7. TABELA: ordens_producao (OP)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `ordens_producao`;
CREATE TABLE `ordens_producao` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `numero_op` VARCHAR(30) NOT NULL UNIQUE,
    `pedido_id` BIGINT NOT NULL,
    `funcionario_id` BIGINT NOT NULL,
    `data_inicio` DATE,
    `hora_inicio` TIME,
    `data_final` DATE,
    `hora_final` TIME,
    `tempo_gasto_minutos` INT DEFAULT 0,
    `status` ENUM('PENDENTE', 'EM_ANDAMENTO', 'PAUSADO', 'CONCLUIDO', 'CANCELADO') NOT NULL DEFAULT 'PENDENTE',
    `observacoes` TEXT,
    `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `atualizado_em` DATETIME ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT `fk_op_pedido` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_op_funcionario` FOREIGN KEY (`funcionario_id`) REFERENCES `usuarios` (`id`),
    INDEX `idx_op_numero` (`numero_op`),
    INDEX `idx_op_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Materiais efetivamente consumidos na OP
DROP TABLE IF EXISTS `op_materiais`;
CREATE TABLE `op_materiais` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `ordem_producao_id` BIGINT NOT NULL,
    `produto_id` BIGINT NOT NULL,
    `quantidade_consumida` DECIMAL(12,3) NOT NULL,
    CONSTRAINT `fk_opm_op` FOREIGN KEY (`ordem_producao_id`) REFERENCES `ordens_producao` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_opm_produto` FOREIGN KEY (`produto_id`) REFERENCES `produtos` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 8. TABELA: financeiro (Receitas e Despesas)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `categorias_financeiras`;
CREATE TABLE `categorias_financeiras` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `nome` VARCHAR(100) NOT NULL,
    `tipo` ENUM('RECEITA', 'DESPESA') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `transacoes_financeiras`;
CREATE TABLE `transacoes_financeiras` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `descricao` VARCHAR(255) NOT NULL,
    `tipo` ENUM('RECEITA', 'DESPESA') NOT NULL,
    `categoria_id` BIGINT,
    `pedido_id` BIGINT,
    `valor` DECIMAL(12,2) NOT NULL,
    `forma_pagamento` ENUM('PIX', 'DINHEIRO', 'CARTAO_CREDITO', 'CARTAO_DEBITO', 'BOLETO', 'TRANSFERENCIA') NOT NULL,
    `parcelado` BOOLEAN NOT NULL DEFAULT FALSE,
    `numero_parcelas` INT DEFAULT 1,
    `parcela_atual` INT DEFAULT 1,
    `data_vencimento` DATE NOT NULL,
    `data_pagamento` DATE,
    `status` ENUM('PENDENTE', 'PAGO', 'CANCELADO') NOT NULL DEFAULT 'PENDENTE',
    `observacoes` TEXT,
    `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `atualizado_em` DATETIME ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT `fk_tf_categoria` FOREIGN KEY (`categoria_id`) REFERENCES `categorias_financeiras` (`id`) ON DELETE SET NULL,
    CONSTRAINT `fk_tf_pedido` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE SET NULL,
    INDEX `idx_tf_vencimento` (`data_vencimento`),
    INDEX `idx_tf_status` (`status`),
    INDEX `idx_tf_tipo` (`tipo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 9. TABELA: whatsapp (Conversas e Mensagens)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `conversas_whatsapp`;
CREATE TABLE `conversas_whatsapp` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `cliente_id` BIGINT NOT NULL UNIQUE,
    `numero_whatsapp` VARCHAR(30) NOT NULL,
    `ultima_mensagem` TEXT,
    `ultima_atualizacao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `nao_lidas` INT NOT NULL DEFAULT 0,
    CONSTRAINT `fk_wa_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `clientes` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `mensagens_whatsapp`;
CREATE TABLE `mensagens_whatsapp` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `conversa_id` BIGINT NOT NULL,
    `direcao` ENUM('ENVIADA', 'RECEBIDA') NOT NULL,
    `conteudo` TEXT,
    `tipo_midia` ENUM('TEXTO', 'IMAGEM', 'PDF', 'COMPROVANTE', 'ORCAMENTO') NOT NULL DEFAULT 'TEXTO',
    `url_midia` VARCHAR(500),
    `status_entrega` ENUM('ENVIANDO', 'ENVIADO', 'ENTREGUE', 'LIDO', 'FALHA') NOT NULL DEFAULT 'ENVIADO',
    `data_hora` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_wm_conversa` FOREIGN KEY (`conversa_id`) REFERENCES `conversas_whatsapp` (`id`) ON DELETE CASCADE,
    INDEX `idx_wm_data` (`data_hora`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 10. TABELA: agenda (Lembretes, Entregas e Produção)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `agenda_eventos`;
CREATE TABLE `agenda_eventos` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `titulo` VARCHAR(150) NOT NULL,
    `descricao` TEXT,
    `tipo` ENUM('ENTREGA', 'RETIRADA', 'PRODUCAO', 'LEMBRETE') NOT NULL,
    `data_hora_inicio` DATETIME NOT NULL,
    `data_hora_fim` DATETIME,
    `pedido_id` BIGINT,
    `concluido` BOOLEAN NOT NULL DEFAULT FALSE,
    `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_agenda_pedido` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 11. TABELA: notificacoes & logs (Auditoria)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `notificacoes`;
CREATE TABLE `notificacoes` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `titulo` VARCHAR(150) NOT NULL,
    `mensagem` TEXT NOT NULL,
    `tipo` ENUM('PEDIDO_ATRASADO', 'ESTOQUE_BAIXO', 'CONTA_VENCIDA', 'WHATSAPP', 'PEDIDO_PRONTO', 'NOVO_CLIENTE') NOT NULL,
    `lida` BOOLEAN NOT NULL DEFAULT FALSE,
    `link` VARCHAR(255),
    `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `logs_auditoria`;
CREATE TABLE `logs_auditoria` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `usuario` VARCHAR(60),
    `acao` VARCHAR(100) NOT NULL,
    `entidade` VARCHAR(80) NOT NULL,
    `entidade_id` VARCHAR(50),
    `detalhes` TEXT,
    `ip` VARCHAR(45),
    `data_hora` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
