# 🎫 Web Ticket - Sistema de Controle de Atendimento

Sistema de gerenciamento de filas para laboratórios médicos, desenvolvido como requisito da disciplina, simulando o fluxo de atendimento do **Laboratório Veritas**.

O projeto implementa regras complexas de priorização, emissão de senhas e relatórios gerenciais.

## 📋 Sobre o Projeto

Este sistema é uma *Single Page Application* (SPA) que gerencia o fluxo de pacientes entre três agentes principais:
1.  **Totem (Cliente):** Emissão de senhas.
2.  **Atendente (Guichê):** Chamada e finalização de atendimentos.
3.  **Painel (TV):** Exibição pública das chamadas em tempo real.

O sistema foi construído para atender aos requisitos de negócio descritos no documento de especificação, incluindo a lógica de intercalação de prioridades e simulação de tempos de atendimento.

## 🚀 Tecnologias Utilizadas

* **Frontend:** [React.js](https://react.dev/) (Vite)
* **Linguagem:** JavaScript (ES6+)
* **Roteamento:** React Router Dom
* **Gerenciamento de Estado:** Context API (Simulação de Backend/Banco de Dados em memória)
* **Estilização:** CSS Modules / CSS Global

## ⚙️ Funcionalidades e Regras de Negócio

### 1. Emissão de Senhas
[cite_start]As senhas seguem rigorosamente o formato `YYMMDD-PPSQ`[cite: 29]:
* `YYMMDD`: Data atual (Ano, Mês, Dia).
* `PP`: Tipo da senha (SP, SG, SE).
* `SQ`: Sequencial diário (reinicia a cada dia).

### 2. Lógica de Fila (Prioridade)
O sistema não utiliza uma fila simples. [cite_start]Ele implementa o algoritmo de intercalação exigido[cite: 23]:
> Fluxo: `[SP] ➔ [SE ou SG] ➔ [SP]`

* **SP (Senha Prioritária):** Alta prioridade.
* **SG (Senha Geral):** Baixa prioridade.
* **SE (Senha Exames):** Prioridade média (intercala com SP).
* *Nota:* O sistema garante que uma senha SP seja chamada a cada duas chamadas, se disponível.

### 3. Simulações
* [cite_start]**Desistência:** Existe uma chance de **5%** de uma senha ser descartada automaticamente ao ser chamada, simulando um cliente que foi embora[cite: 28].
* [cite_start]**Tempo Médio (TM):** O sistema calcula tempos estimados baseados no tipo de senha (ex: SP ~15min, SG ~5min)[cite: 15, 17, 21].

### 4. Painel e Relatórios
* [cite_start]**Painel:** Exibe a senha atual e as últimas 4 chamadas[cite: 25].
* [cite_start]**Relatórios:** Mostra estatísticas de senhas emitidas vs. atendidas e detalhamento por tipo[cite: 30, 31, 32].

## 📦 Como Rodar o Projeto

Pré-requisitos: Você precisa ter o [Node.js](https://nodejs.org/) instalado.

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/SEU_USUARIO/web_ticket.git](https://github.com/SEU_USUARIO/web_ticket.git)
    ```

2.  **Entre na pasta do projeto:**
    ```bash
    cd web_ticket
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Execute o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

5.  **Acesse no navegador:**
    Geralmente em `http://localhost:5173`

## 📂 Estrutura de Arquivos

A estrutura do projeto segue o padrão exigido, com a raiz do repositório contendo os arquivos de configuração:

```text
web_ticket/
├── src/
│   ├── contexts/       # Lógica de filas (TicketContext)
│   ├── pages/          # Telas (Totem, Atendente, Painel, Relatórios)
│   ├── App.jsx         # Configuração de Rotas e Menu
│   └── main.jsx        # Ponto de entrada
├── public/
├── index.html
├── package.json
├── README.md
├── TODO.md
└── LICENSE