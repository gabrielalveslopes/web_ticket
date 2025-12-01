import { useState } from 'react';
import { useTicket } from '../contexts/TicketContext';

const Atendente = () => {
  const { chamarProximo, senhaEmAtendimento, encerrarAtendimento, fila } = useTicket();
  const [guiche] = useState(1);

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', textAlign: 'center', color: '#fff' }}>
      <h1>👨‍💻 Área do Atendente - Guichê {guiche}</h1>
      
      {/* Placar de filas - Ajustei a cor do texto aqui também */}
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px', color: '#333' }}>
        <span style={{ background: '#eee', padding: '10px', borderRadius: '5px' }}>
          Fila SP: <strong>{fila.filter(t => t.tipo === 'SP').length}</strong>
        </span>
        <span style={{ background: '#eee', padding: '10px', borderRadius: '5px' }}>
          Fila SG: <strong>{fila.filter(t => t.tipo === 'SG').length}</strong>
        </span>
        <span style={{ background: '#eee', padding: '10px', borderRadius: '5px' }}>
          Fila SE: <strong>{fila.filter(t => t.tipo === 'SE').length}</strong>
        </span>
      </div>

      <div style={{ border: '1px solid #ddd', padding: '30px', borderRadius: '10px', background: '#fff' }}>
        
        {!senhaEmAtendimento ? (
          <div style={{ color: '#333' }}> {/* Força cor escura quando livre */}
            <h2 style={{ color: '#666' }}>Guichê Livre</h2>
            <p>Aguardando chamada...</p>
            <button 
              onClick={() => chamarProximo(guiche)}
              style={{ 
                padding: '15px 30px', fontSize: '1.2rem', 
                background: '#007bff', color: 'white', 
                border: 'none', borderRadius: '5px', cursor: 'pointer' 
              }}
              disabled={fila.length === 0}
            >
              {fila.length === 0 ? 'Sem senhas na fila' : '📢 CHAMAR PRÓXIMO'}
            </button>
          </div>
        ) : (
          <div style={{ color: '#333' }}> {/* Força cor escura quando atendendo */}
            <h3 style={{ color: '#28a745' }}>EM ATENDIMENTO</h3>
            
            {/* AQUI ESTAVA O PROBLEMA: Adicionei color: #333 */}
            <h1 style={{ fontSize: '4rem', margin: '10px 0', color: '#333' }}>
              {senhaEmAtendimento.id}
            </h1>
            
            <p>
              Tipo: <strong>{senhaEmAtendimento.tipo}</strong> | 
              Prioridade: {senhaEmAtendimento.tipo === 'SP' ? 'Alta' : 'Normal'}
            </p>
            
            <hr style={{ margin: '20px 0' }} />

            <button 
              onClick={encerrarAtendimento}
              style={{ 
                padding: '15px 30px', fontSize: '1.2rem', 
                background: '#dc3545', color: 'white', 
                border: 'none', borderRadius: '5px', cursor: 'pointer' 
              }}
            >
              ✅ FINALIZAR ATENDIMENTO
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Atendente;