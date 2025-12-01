import { useTicket } from '../contexts/TicketContext';

const Relatorios = () => {
  const { historico } = useTicket();

  // Cálculos Estatísticos
  const totalEmitidas = historico.length;
  const atendidas = historico.filter(t => t.status === 'finalizado' || t.status === 'atendendo');
  const totalAtendidas = atendidas.length;

  // Por tipo
  const countTipo = (tipo) => historico.filter(t => t.tipo === tipo).length;
  const countAtendidasTipo = (tipo) => atendidas.filter(t => t.tipo === tipo).length;

  // Estilos simples para Tabela e Cards
  const cardStyle = {
    background: '#fff', padding: '20px', borderRadius: '8px', 
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: 1, textAlign: 'center'
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto', background: '#f4f4f9', minHeight: '100vh', color: '#333' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>📊 Relatórios Gerenciais</h1>

      {/* 1. Resumo Quantitativo */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '40px', flexWrap: 'wrap' }}>
        <div style={cardStyle}>
          <h3>Total Emitidas</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#007bff' }}>{totalEmitidas}</p>
        </div>
        <div style={cardStyle}>
          <h3>Total Atendidas</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#28a745' }}>{totalAtendidas}</p>
        </div>
        <div style={cardStyle}>
          <h3>Prioritárias (SP)</h3>
          <p>Emit: {countTipo('SP')} | Atend: {countAtendidasTipo('SP')}</p>
        </div>
        <div style={cardStyle}>
          <h3>Geral (SG)</h3>
          <p>Emit: {countTipo('SG')} | Atend: {countAtendidasTipo('SG')}</p>
        </div>
      </div>

      {/* 2. Tabela Detalhada */}
      <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3>Detalhamento das Senhas</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ background: '#eee', textAlign: 'left' }}>
              <th style={{ padding: '10px' }}>Senha</th>
              <th style={{ padding: '10px' }}>Tipo</th>
              <th style={{ padding: '10px' }}>Hora Emissão</th>
              <th style={{ padding: '10px' }}>Hora Atendimento</th>
              <th style={{ padding: '10px' }}>Guichê</th>
              <th style={{ padding: '10px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {historico.length === 0 ? (
              <tr><td colSpan="6" style={{ padding: '20px', textAlign: 'center' }}>Nenhum dado registrado.</td></tr>
            ) : (
              historico.map((ticket) => (
                <tr key={ticket.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px', fontWeight: 'bold' }}>{ticket.id}</td>
                  <td style={{ padding: '10px' }}>{ticket.tipo}</td>
                  <td style={{ padding: '10px' }}>{ticket.dataEmissao.toLocaleTimeString()}</td>
                  <td style={{ padding: '10px' }}>
                    {ticket.dataAtendimento ? ticket.dataAtendimento.toLocaleTimeString() : '-'}
                  </td>
                  <td style={{ padding: '10px' }}>{ticket.guiche ? ticket.guiche : '-'}</td>
                  <td style={{ padding: '10px' }}>
                    <span style={{ 
                      padding: '4px 8px', borderRadius: '4px', fontSize: '0.9rem', color: '#fff',
                      backgroundColor: 
                        ticket.status === 'aguardando' ? '#ffc107' :
                        ticket.status === 'atendendo' ? '#28a745' :
                        ticket.status === 'finalizado' ? '#6c757d' : '#dc3545' // descartado
                    }}>
                      {ticket.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Relatorios;