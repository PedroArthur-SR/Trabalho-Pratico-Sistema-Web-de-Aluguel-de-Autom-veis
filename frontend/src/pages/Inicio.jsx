import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Inicio() {
  const { usuario, carregando } = useAuth();

  if (carregando) return <p>Carregando...</p>;
  if (!usuario) return <Navigate to="/login" replace />;
  return <Navigate to={usuario.perfil === 'Agente' ? '/clientes' : '/perfil'} replace />;
}

export default Inicio;