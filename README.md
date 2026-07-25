# 🖨️ ERP Web para Gráfica Rápida

Sistema completo de Gestão Empresarial (ERP) desenvolvido especialmente para **Gráficas Rápidas, Comunicação Visual e Copiadoras**. 

O sistema conta com arquitetura profissional em camadas (Clean Code, SOLID, MVC), suporte a **Modo Escuro / Claro**, painel KanBan de pedidos, controle de estoque com baixa automática, chão de fábrica com cronômetro de produção, módulo financeiro completo (DRE/Fluxo de Caixa), relatórios em PDF/Excel/CSV, integração com WhatsApp e rastreamento de pedidos via Código QR.

---

## 🚀 Tecnologias Utilizadas

### **Backend**
- **Java 21 LTS**
- **Spring Boot 3.3.x** (Web, Data JPA, Security, Validation, WebSocket STOMP)
- **Spring Security + JWT (JSON Web Token)**
- **MySQL 8.0**
- **Hibernate ORM**
- **Springdoc OpenAPI 2.x (Swagger UI)**
- **OpenPDF / Apache POI** (Geração de relatórios PDF e Excel XLSX)
- **Maven**

### **Frontend**
- **React 18** (Vite SPA)
- **JavaScript (ES6+) / HTML5 / CSS3**
- **Recharts** (Gráficos interativos)
- **Lucide Icons**
- **SockJS / StompJS** (Notificações WebSocket em tempo real)
- **QRCode.react**

### **Infraestrutura & Deploy**
- **Docker & Docker Compose**
- **Nginx** (Servidor Web & Reverse Proxy para Frontend SPA)
- **Tomcat Embarcado**

---

## 👑 Níveis de Acesso & Credenciais Padrão (RBAC)

O sistema possui Controle de Acesso Baseado em Perfis (RBAC):

| Perfil | Login | Senha | Permissões |
| :--- | :--- | :--- | :--- |
| **Administrador** | `admin` | `123456` | Acesso total e absoluto a todas as funcionalidades do sistema |
| **Gerente** | `gerente` | `123456` | Cadastra clientes, funcionários, estoque, serviços, despesas e acompanha pedidos |
| **Funcionário** | `funcionario` | `123456` | Visualiza ordens de produção atribuídas e altera o status do trabalho |

---

## 🛠️ Como Executar o Projeto

### 🐳 1. Execução Simplificada via Docker Compose (Recomendado)

Suba todo o ambiente (Banco MySQL + Backend Spring + Frontend Nginx) com 1 único comando:

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/erp-grafica.git
cd erp-grafica

# Iniciar contêineres em segundo plano
docker compose up --build -d
```

#### **Acessos no Navegador:**
- 🌐 **Sistema Web ERP**: [http://localhost](http://localhost)
- 📑 **Swagger API Docs**: [http://localhost:8080/api/swagger-ui.html](http://localhost:8080/api/swagger-ui.html)

---

### 🛑 Como Parar ou Desligar os Contêineres no Docker

- **Parar e remover os contêineres** (Mantendo os dados salvos no banco):
  ```bash
  docker compose down
  ```
- **Pausar temporariamente a execução**:
  ```bash
  docker compose stop
  ```
- **Parar e Resetar totalmente o Banco de Dados**:
  ```bash
  docker compose down -v
  ```

---

### 💻 2. Execução Local (Desenvolvimento Manual)

#### **Passo 1: Banco de Dados MySQL**
1. Crie o banco de dados e as tabelas executando o script SQL:
   - [`database/schema.sql`](file:///home/dev/Documentos/ERP%20Gr%C3%A1fica/database/schema.sql)
2. Popule os dados iniciais (Perfis, Admin, Insumos e Serviços):
   - [`database/data.sql`](file:///home/dev/Documentos/ERP%20Gr%C3%A1fica/database/data.sql)

#### **Passo 2: Iniciar o Backend (Spring Boot)**
```bash
cd backend

# Compilar e rodar a aplicação Spring Boot
mvn spring-boot:run
```
*(O servidor REST rodará em `http://localhost:8080/api`)*

#### **Passo 3: Iniciar o Frontend (React + Vite)**
```bash
cd frontend

# Instalar dependências
npm install

# Rodar o servidor de desenvolvimento Vite
npm run dev
```
*(Acesse o sistema no navegador em `http://localhost:3000`)*

---

## ✨ Principais Funcionalidades do ERP

### 📊 **Dashboard em Tempo Real**
- KPIs de total de pedidos, pedidos em andamento, concluídos e atrasados.
- Faturamento do dia, faturamento do mês, gastos e lucro estimado.
- Gráficos dinâmicos de faturamento x despesas.
- Rankings dos 5 serviços e produtos mais vendidos.

### 👥 **Cadastro & CRM de Clientes**
- Cadastro de Nome, CPF/CNPJ, Telefone, WhatsApp, E-mail e Endereço.
- Histórico completo de serviços consumidos por cliente.
- Link direto para iniciar conversa no WhatsApp Web ou App.

### 💬 **Integração WhatsApp Business**
- Central de atendimento com envio de mensagens de texto, imagens, orçamentos e comprovantes em 1 clique.
- Suporte a mensagens diretas (`wa.me`) e suporte nativo a Webhooks reais via WhatsApp Business Cloud API (Meta).

### 📦 **Controle de Estoque & Insumos**
- Cadastro de produtos com categoria, fornecedor, código de barras, estoque mínimo, valor de compra e venda.
- **Baixa automática no estoque** quando uma Ordem de Produção ou Pedido entra em produção.
- Alertas visuais e notificações em tempo real quando atinge a quantidade mínima.

### 🛒 **Gestão de Pedidos & KanBan**
- Visualização em **KanBan** ou **Tabela**.
- Ciclo de vida completo dos status: `Recebido` ➔ `Em Orçamento` ➔ `Aguardando Aprovação` ➔ `Aprovado` ➔ `Em Produção` ➔ `Pronto` ➔ `Entregue`.
- **Auditoria**: Registra Usuário, Data, Hora e Observação em cada mudança de status.
- **QR Code**: Geração automática de Código QR para o cliente acompanhar o status online sem precisar de login.

### ⚙️ **Ordem de Produção (OP)**
- Chão de fábrica com visão focada para impressores e operadores.
- Cronômetro de tempo de produção (grava data/hora inicial, final e calcula minutos gastos).
- Lista de insumos consumidos.

### 💰 **Controle Financeiro & DRE**
- Lançamento de despesas (Água, Energia, Internet, Aluguel, Salários, Impostos, Fornecedores).
- Registro de receitas por PIX, Dinheiro, Cartão de Crédito/Débito, Boleto e Transferência.
- Relatório de Contas a Pagar, Contas a Receber e Fluxo de Caixa.

### 🖨️ **Central de Impressão & Relatórios**
- Modelos de impressão formatados para **Orçamentos, Pedidos, Ordens de Produção, Etiquetas Térmicas e Recibos/Cupons**.
- Exportação de listagens em **PDF**, **Excel (.xlsx)** e **CSV**.
- **Backup do Banco de Dados**: Download em 1 clique do script `.sql`.

---

## 🎨 Design & Usabilidade
- Interface moderna e responsiva desenvolvida com Design System customizado.
- **Modo Escuro (Dark Mode) / Modo Claro (Light Mode)** com alternância persistente no navegador.

---

## 📝 Licença

Este projeto está sob a licença MIT. Sinta-se livre para utilizar e aprimorar para sua gráfica!
