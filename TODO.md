# Lista de Tarefas (Web Ticket)

Este arquivo descreve o roteiro de implementação do sistema de controle de atendimento para o Laboratório Veritas, baseado nos requisitos do projeto.

## 1. Configuração do Projeto
- [x] Inicializar projeto React (Vite) na raiz do repositório.
- [x] Configurar `react-router-dom` para navegação.
- [x] Configurar estrutura de pastas (`src/contexts`, `src/pages`, `src/components`).
- [x] Adicionar arquivos obrigatórios (`README.md`, `LICENSE`, `TODO.md`).

## 2. Lógica de Negócios (TicketContext)
- [x] **Estrutura da Senha:** Implementar objeto com ID, Tipo, Data Emissão, Data Atendimento e Status.
- [x] **Gerador de IDs:** Formatar conforme padrão `YYMMDD-PPSQ`.
    - [x] `YYMMDD`: Data atual.
    - [x] `PP`: Tipo (SP, SG, SE).
    - [x] `SQ`: Sequencial diário (reinicia ao recarregar/novo dia).
- [x] **Algoritmo de Prioridade:** Implementar lógica de intercalação `[SP] -> [SE|SG] -> [SP]`.
- [x] **Regra de Descarte:** Implementar 5% de chance de uma senha ser descartada ao ser chamada.
- [x] **Simulação de Tempo (TM):** Definir tempos estimados por tipo:
    - [x] SP: 15 min (+/- 5 min).
    - [x] SG: 5 min (+/- 3 min).
    - [x] SE: < 1 min.

## 3. Interface - Agente Cliente (Totem)
- [x] Criar tela com botões grandes para seleção de serviço.
- [x] Opções: Prioritário (SP), Geral (SG), Exames (SE).
- [x] Feedback visual: Exibir a senha gerada (ex: impressora térmica simulada).

## 4. Interface - Agente Atendente
- [x] Painel de controle do Guichê.
- [x] Visualização das filas de espera (contadores por tipo).
- [x] Botão "Chamar Próximo" (executa a lógica de prioridade).
- [x] Botão "