-- ============================================================================
-- SCRIPT DML: ERP GRÁFICA RÁPIDA (Seeds e Dados Iniciais)
-- ============================================================================

USE `erp_grafica`;

-- 1. Perfis
INSERT INTO `perfis` (`id`, `nome`, `descricao`) VALUES
(1, 'ROLE_ADMIN', 'Administrador com acesso total ao sistema'),
(2, 'ROLE_GERENTE', 'Gerente com acesso a cadastro de clientes, estoque, serviços, financeiro e pedidos'),
(3, 'ROLE_FUNCIONARIO', 'Funcionário operacional com acesso às ordens de produção e pedidos atribuídos');

-- 2. Usuários Iniciais (Senhas criptografadas BCrypt para 'admin123', 'gerente123', 'func123')
-- BCrypt para '123456': $2a$10$EblZqNptyYvcLm/VwDCVAuBjzZOI7khzdyGPBr08PpIi0na624b8.
INSERT INTO `usuarios` (`id`, `nome`, `telefone`, `cargo`, `login`, `senha`, `ativo`) VALUES
(1, 'Administrador Geral', '(11) 99999-0001', 'Administrador do Sistema', 'admin', '$2a$10$EblZqNptyYvcLm/VwDCVAuBjzZOI7khzdyGPBr08PpIi0na624b8.', TRUE),
(2, 'Carlos Gerente', '(11) 99999-0002', 'Gerente Operacional', 'gerente', '$2a$10$EblZqNptyYvcLm/VwDCVAuBjzZOI7khzdyGPBr08PpIi0na624b8.', TRUE),
(3, 'João Operador', '(11) 99999-0003', 'Impressor Digital', 'funcionario', '$2a$10$EblZqNptyYvcLm/VwDCVAuBjzZOI7khzdyGPBr08PpIi0na624b8.', TRUE);

INSERT INTO `usuario_perfis` (`usuario_id`, `perfil_id`) VALUES
(1, 1), -- Admin tem ROLE_ADMIN
(2, 2), -- Gerente tem ROLE_GERENTE
(3, 3); -- Funcionario tem ROLE_FUNCIONARIO

-- 3. Clientes Iniciais
INSERT INTO `clientes` (`id`, `nome`, `cpf_cnpj`, `telefone`, `whatsapp`, `email`, `cidade`, `estado`, `observacoes`) VALUES
(1, 'Empresa Alvorada LTDA', '12.345.678/0001-90', '(11) 3333-4444', '5511988881111', 'contato@alvorada.com.br', 'São Paulo', 'SP', 'Cliente VIP - Faturamento mensal'),
(2, 'Mariana Silva', '123.456.789-00', '(11) 97777-2222', '5511977772222', 'mariana.silva@email.com', 'Campinas', 'SP', 'Cliente final - pagamento no Pix'),
(3, 'Escola Aprendizagem', '98.765.432/0001-10', '(11) 3444-5555', '5511966663333', 'compras@aprendizagem.edu.br', 'São Paulo', 'SP', 'Pedir aprovação previa de orçamento');

-- 4. Produtos de Estoque (Insumos)
INSERT INTO `produtos` (`id`, `nome`, `categoria`, `fornecedor`, `codigo_barras`, `quantidade`, `quantidade_minima`, `valor_compra`, `valor_venda`, `unidade`, `localizacao`) VALUES
(1, 'Papel Lona Vinil 440g BR', 'Lonas', 'Mídia Suprimentos', '789100000001', 150.000, 30.000, 12.50, 45.00, 'M2', 'Prateleira A1'),
(2, 'Papel Couché 150g A4 (Pacote 500fls)', 'Papeis', 'PaperCo', '789100000002', 45.000, 10.000, 35.00, 90.00, 'PCT', 'Prateleira B2'),
(3, 'Tinta Solvente Ciano (1 Liter)', 'Tintas', 'InkTech', '789100000003', 8.000, 3.000, 120.00, 250.00, 'UN', 'Armário Químicos'),
(4, 'Adesivo Vinil Brilho 1.06m', 'Adesivos', 'Mídia Suprimentos', '789100000004', 80.000, 20.000, 8.50, 35.00, 'M2', 'Prateleira A2'),
(5, 'Caneca de Porcelana Branca 325ml', 'Sublimação', 'SubliPrim', '789100000005', 24.000, 20.000, 7.80, 28.00, 'UN', 'Estoque Caixas');

-- 5. Catálogo de Serviços
INSERT INTO `servicos` (`id`, `nome`, `descricao`, `preco`, `tempo_medio_minutos`, `categoria`, `ativo`) VALUES
(1, 'Impressão Banner Lona 440g', 'Banner em lona 440g com acabamento em bastão e cordão', 65.00, 45, 'Banner', TRUE),
(2, 'Adesivo Personalizado Recortado', 'Adesivo em vinil com recorte eletrônico', 50.00, 30, 'Adesivo', TRUE),
(3, 'Cartão de Visita 250g (1000 un)', 'Cartão 9x5cm verniz total frente', 95.00, 120, 'Cartão de Visita', TRUE),
(4, 'Caneca Personalizada Sublimada', 'Caneca de cerâmica com estampa personalizada', 35.00, 20, 'Caneca personalizada', TRUE),
(5, 'Panfleto 10x14cm Couche 115g (1000 un)', 'Panfletos coloridos frente e verso', 140.00, 180, 'Panfleto', TRUE),
(6, 'Encadernação Espiral A4', 'Encadernação com capa transparente e espiral preto', 12.00, 15, 'Encadernação', TRUE);

-- Insumos por Serviço
INSERT INTO `servico_insumos` (`servico_id`, `produto_id`, `quantidade_usada`) VALUES
(1, 1, 1.000), -- Banner usa 1m2 Lona
(1, 3, 0.050), -- Banner usa tinta
(2, 4, 1.000), -- Adesivo usa vinil
(4, 5, 1.000); -- Caneca usa 1 caneca branca

-- 6. Categorias Financeiras
INSERT INTO `categorias_financeiras` (`id`, `nome`, `tipo`) VALUES
(1, 'Venda de Serviços', 'RECEITA'),
(2, 'Venda de Produtos', 'RECEITA'),
(3, 'Energia Elétrica', 'DESPESA'),
(4, 'Água e Esgoto', 'DESPESA'),
(5, 'Internet e Telefone', 'DESPESA'),
(6, 'Aluguel do Galpão', 'DESPESA'),
(7, 'Salários e Encargos', 'DESPESA'),
(8, 'Fornecedores de Insumos', 'DESPESA'),
(9, 'Impostos (DAS / Simples)', 'DESPESA'),
(10, 'Combustível e Transporte', 'DESPESA');

-- 7. Pedidos de Amostra
INSERT INTO `pedidos` (`id`, `numero_pedido`, `cliente_id`, `funcionario_id`, `descricao`, `urgencia`, `data_entrada`, `prazo`, `status`, `valor_subtotal`, `desconto`, `valor_final`, `observacoes`, `qrcode_token`) VALUES
(1, 'PED-2026-0001', 1, 3, 'Banner de inauguração 2x1m', 'ALTA', NOW() - INTERVAL 2 DAY, NOW() + INTERVAL 1 DAY, 'EM_PRODUCAO', 130.00, 10.00, 120.00, 'Enviar foto antes de entregar', 'TOKEN_PED_0001'),
(2, 'PED-2026-0002', 2, 3, 'Caneca presente de aniversário', 'MEDIA', NOW() - INTERVAL 1 DAY, NOW() + INTERVAL 2 DAY, 'APROVADO', 35.00, 0.00, 35.00, 'Nome: Mariana na estampa', 'TOKEN_PED_0002'),
(3, 'PED-2026-0003', 3, 3, '1000 Panfletos Escolares', 'MEDIA', NOW() - INTERVAL 5 DAY, NOW() - INTERVAL 1 DAY, 'PRONTO', 140.00, 0.00, 140.00, 'Cliente virá retirar', 'TOKEN_PED_0003');

INSERT INTO `pedido_itens` (`pedido_id`, `servico_id`, `quantidade`, `valor_unitario`, `valor_total`) VALUES
(1, 1, 2, 65.00, 130.00),
(2, 4, 1, 35.00, 35.00),
(3, 5, 1, 140.00, 140.00);

-- 8. Ordens de Produção
INSERT INTO `ordens_producao` (`id`, `numero_op`, `pedido_id`, `funcionario_id`, `data_inicio`, `hora_inicio`, `status`, `observacoes`) VALUES
(1, 'OP-2026-0001', 1, 3, CURRENT_DATE(), '09:00:00', 'EM_ANDAMENTO', 'Imprimindo em alta resolução'),
(2, 'OP-2026-0002', 2, 3, CURRENT_DATE(), '10:30:00', 'PENDENTE', 'Aguardando arte final ajustada');

-- 9. Transações Financeiras
INSERT INTO `transacoes_financeiras` (`descricao`, `tipo`, `categoria_id`, `pedido_id`, `valor`, `forma_pagamento`, `data_vencimento`, `data_pagamento`, `status`) VALUES
('Recebimento Pedido PED-2026-0001', 'RECEITA', 1, 1, 120.00, 'PIX', CURRENT_DATE(), CURRENT_DATE(), 'PAGO'),
('Pagamento Conta de Luz', 'DESPESA', 3, NULL, 480.50, 'BOLETO', CURRENT_DATE() + INTERVAL 5 DAY, NULL, 'PENDENTE'),
('Pagamento Internet Fibra', 'DESPESA', 5, NULL, 150.00, 'PIX', CURRENT_DATE(), CURRENT_DATE(), 'PAGO'),
('Aluguel Março', 'DESPESA', 6, NULL, 2200.00, 'TRANSFERENCIA', CURRENT_DATE() + INTERVAL 10 DAY, NULL, 'PENDENTE');

-- 10. Conversa WhatsApp Simulada
INSERT INTO `conversas_whatsapp` (`id`, `cliente_id`, `numero_whatsapp`, `ultima_mensagem`, `nao_lidas`) VALUES
(1, 1, '5511988881111', 'Olá, o meu banner já está em produção?', 1);

INSERT INTO `mensagens_whatsapp` (`conversa_id`, `direcao`, `conteudo`, `tipo_midia`, `status_entrega`) VALUES
(1, 'ENVIADA', 'Olá! Seu pedido PED-2026-0001 foi aprovado.', 'TEXTO', 'LIDO'),
(1, 'RECEBIDA', 'Olá, o meu banner já está em produção?', 'TEXTO', 'ENTREGUE');
