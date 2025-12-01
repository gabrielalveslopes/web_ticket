import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { TicketProvider } from './contexts/TicketContext';
import Totem from './pages/Totem';
import Atendente from './pages/Atendente';
import Painel from './pages/Painel'; 
import Relatorios from './pages/Relatorios';

// Estilos do Menu
const navStyle = { padding: '20px', background: '#f0f0f0', marginBottom: '20px' };
const linkStyle = { marginRight: '15px', textDecoration: 'none', color: '#333', fontWeight: 'bold' };

const Menu = () => (
  <nav style={navStyle}>
    <Link style={linkStyle} to="/">🏠 Início</Link>
    <Link style={linkStyle} to="/totem">🎫 Totem</Link>
    <Link style={linkStyle} to="/atendente">👨‍💻 Atendente</Link>
    <Link style={linkStyle} to="/painel">📺 Painel</Link>
    <Link style={linkStyle} to="/relatorios">📊 Relatórios</Link>
  </nav>
);

const Home = () => (
  <div style={{padding: 20}}>
    <h1>Bem-vindo ao Web Ticket</h1>
    <p>Escolha uma opção no menu acima para começar.</p>
  </div>
);

function App() {
  return (
    <TicketProvider>
      <Router>
        <div className="app-container">
          <Menu />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/totem" element={<Totem />} />
            <Route path="/atendente" element={<Atendente />} />
            <Route path="/painel" element={<Painel />} />
            <Route path="/relatorios" element={<Relatorios />} />
          </Routes>
        </div>
      </Router>
    </TicketProvider>
  );
}

export default App;