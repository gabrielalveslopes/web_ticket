import { createContext, useState, useContext } from 'react';

const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  // Estados para gerenciar as filas e senhas
  const [fila, setFila] = useState([]);
  const [historico, setHistorico] = useState([]);
  const [ultimasChamadas, setUltimasChamadas] = useState([]); 
  const [senhaEmAtendimento, setSenhaEmAtendimento] = useState(null);
  
  // Controle de Sequência Diária (SP: 1, SG: 1, SE: 1)
  const [sequencia, setSequencia] = useState({ SP: 1, SG: 1, SE: 1 });

  // === 1. Função para Gerar Senha (YYMMDD-PPSQ) ===
  const gerarSenha = (tipo) => {
    const hoje = new Date();
    const yy = hoje.getFullYear().toString().slice(-2);
    const mm = (hoje.getMonth() + 1).toString().padStart(2, '0');
    const dd = hoje.getDate().toString().padStart(2, '0');
    
    // Formata a sequência para ter dois dígitos (ex: 01, 09, 10)
    const sq = sequencia[tipo].toString().padStart(2, '0');
    const id = `${yy}${mm}${dd}-${tipo}${sq}`;

    const novaSenha = {
      id,
      tipo, // SP, SG ou SE
      dataEmissao: hoje,
      dataAtendimento: null,
      status: 'aguardando', 
      guiche: null
    };

    setFila((prev) => [...prev, novaSenha]);
    setHistorico((prev) => [...prev, novaSenha]);
    setSequencia((prev) => ({ ...prev, [tipo]: prev[tipo] + 1 }));
    
    return novaSenha;
  };

  // === 2. Função para Chamar Próximo (Regra de Intercalação) ===
  const chamarProximo = (guicheId) => {
    if (fila.length === 0) return null;

    // Regra: 5% das senhas são descartadas (simulação de desistência)
    const deveDescartar = Math.random() < 0.05;

    const ultima = ultimasChamadas[0]; // A mais recente chamada
    let proxima = null;

    // Verifica quais tipos existem na fila
    const existeSP = fila.find(t => t.tipo === 'SP');
    const existeSE = fila.find(t => t.tipo === 'SE');
    const existeSG = fila.find(t => t.tipo === 'SG');

    // Lógica do PDF: [SP] -> [SE|SG] -> [SP]
    if (ultima?.tipo === 'SP') {
      // Se a última foi SP, tenta chamar SE, depois SG.
      if (existeSE) proxima = existeSE;
      else if (existeSG) proxima = existeSG;
      else proxima = existeSP; 
    } else {
      // Se a última NÃO foi SP, a prioridade volta a ser SP.
      if (existeSP) proxima = existeSP;
      else if (existeSE) proxima = existeSE; 
      else proxima = existeSG;
    }

    // Se a lógica acima não encontrou ninguém específico, pega o primeiro da fila geral
    if (!proxima) proxima = fila[0];

    // Remove da fila de espera
    setFila((prev) => prev.filter(t => t.id !== proxima.id));

    if (deveDescartar) {
      // Se caiu nos 5%, marca como descartado e tenta chamar o próximo recursivamente
      atualizarStatus(proxima.id, 'descartado', guicheId);
      return chamarProximo(guicheId);
    }

    // Prepara a senha para atendimento
    proxima.status = 'atendendo';
    proxima.guiche = guicheId;
    proxima.dataAtendimento = new Date();
    
    setSenhaEmAtendimento(proxima);
    // Adiciona ao painel (mantendo apenas as 5 últimas)
    setUltimasChamadas((prev) => [proxima, ...prev].slice(0, 5)); 
    atualizarStatus(proxima.id, 'atendendo', guicheId);

    return proxima;
  };

  const encerrarAtendimento = () => {
    if (senhaEmAtendimento) {
      atualizarStatus(senhaEmAtendimento.id, 'finalizado', senhaEmAtendimento.guiche);
      setSenhaEmAtendimento(null);
    }
  };

  const atualizarStatus = (id, status, guiche) => {
    setHistorico((prev) => prev.map(t => 
      t.id === id ? { ...t, status, guiche, dataAtendimento: new Date() } : t
    ));
  };

  return (
    <TicketContext.Provider value={{
      fila,
      historico,
      ultimasChamadas,
      senhaEmAtendimento,
      gerarSenha,
      chamarProximo,
      encerrarAtendimento
    }}>
      {children}
    </TicketContext.Provider>
  );
};

export const useTicket = () => useContext(TicketContext);