import { useTicket } from '../contexts/TicketContext';

const Painel = () => {
  const { ultimasChamadas } = useTicket();
  
  const atual = ultimasChamadas[0];
  const historico = ultimasChamadas.slice(1, 5);

  return (
    <div style={{ height: 'calc(100vh - 100px)', background: '#222', color: '#fff', display: 'flex', flexDirection: 'column' }}>
      <header style={{ background: '#b71c1c', padding: '20px', textAlign: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>PAINEL DE CHAMADAS</h1>
      </header>

      <div style={{ display: 'flex', flex: 1, height: '100%' }}>
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', borderRight: '2px solid #555' }}>
          {atual ? (
            <>
              <h2 style={{ fontSize: '3rem', marginBottom: '0', color: '#ccc' }}>SENHA ATUAL</h2>
              <h1 style={{ fontSize: '8rem', margin: '20px 0', color: '#ffeb3b', fontWeight: 'bold' }}>{atual.id}</h1>
              <h3 style={{ fontSize: '3rem', color: '#fff' }}>GUICHÊ {atual.guiche}</h3>
            </>
          ) : (
            <h2 style={{ color: '#777' }}>Aguardando...</h2>
          )}
        </div>

        <div style={{ flex: 1, background: '#333', padding: '20px' }}>
          <h2 style={{ borderBottom: '1px solid #777', paddingBottom: '10px' }}>Últimas</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {historico.map((t) => (
              <li key={t.id} style={{ background: '#444', marginBottom: '15px', padding: '15px', borderRadius: '8px', fontSize: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 'bold', color: '#fff' }}>{t.id}</span>
                <span style={{ color: '#aaa' }}>Guichê {t.guiche}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Painel;