import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Navbar() {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();

  function handleSair() {
    sair();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <strong>Aluguel de Automóveis</strong>
      <div className="navbar-links">
        {!usuario && (
          <>
            <Link to="/login">Entrar</Link>
            <Link to="/cadastro">Cadastrar</Link>
          </>
        )}
        {usuario?.perfil === 'Cliente' && <Link to="/perfil">Meu perfil</Link>}
        {usuario?.perfil === 'Agente' && <Link to="/clientes">Clientes</Link>}
        {usuario && (
          <>
            <span>
              {usuario.nome} ({usuario.perfil})
            </span>
            <button className="btn btn-secundario" onClick={handleSair}>
              Sair
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;