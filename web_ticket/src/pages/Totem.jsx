import { useState } from 'react';
import { useTicket } from '../contexts/TicketContext';

const Totem = () => {
  const { gerarSenha } = useTicket();
  const [ultimoTicket, setUltimoTicket] = useState(null);

  const handleClick = (tipo) => {
    const novoTicket = gerarSenha(tipo);
    setUltimoTicket(novoTicket);
    
    // Limpa a senha da tela após 5 segundos
    setTimeout(() => {
      setUltimoTicket(null);
    }, 5000);
  };

  const btnStyle = {
    padding: '30px',
    fontSize: '1.5rem',
    cursor: 'pointer',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    fontWeight: 'bold',
    width: '200px',
    height: '150px'
  };

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Bem-vindo ao Laboratório Veritas</h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '40px' }}>
        Por favor, selecione seu tipo de atendimento:
      </p>

      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button onClick={() => handleClick('SP')} style={{ ...btnStyle, backgroundColor: '#ff9800' }}>
          PRIORITÁRIO <br/> (Idosos, Gestantes)
        </button>

        <button onClick={() => handleClick('SG')} style={{ ...btnStyle, backgroundColor: '#2196f3' }}>
          ATENDIMENTO <br/> GERAL
        </button>

        <button onClick={() => handleClick('SE')} style={{ ...btnStyle, backgroundColor: '#4caf50' }}>
          RETIRADA DE <br/> EXAMES
        </button>
      </div>

      {ultimoTicket && (
        <div style={{ marginTop: '50px', padding: '20px', border: '3px dashed #333', display: 'inline-block' }}>
          <h2>Sua senha é:</h2>
          <h1 style={{ fontSize: '4rem', margin: '10px 0', color: '#333' }}>
            {ultimoTicket.id}
          </h1>
          <p>Aguarde ser chamado no painel.</p>
        </div>
      )}
    </div>
  );
};

export default Totem;