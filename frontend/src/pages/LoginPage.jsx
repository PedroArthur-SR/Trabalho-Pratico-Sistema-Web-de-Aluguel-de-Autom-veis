import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginForm from '../components/auth/LoginForm';

function LoginPage() {
  const { usuario, entrar } = useAuth();

  if (usuario) return <Navigate to="/" replace />;

  return (
    <div>
      <h2>Entrar</h2>
      <LoginForm onEntrar={entrar} />
      <p>
        Ainda não tem cadastro? <Link to="/cadastro">Cadastre-se</Link>
      </p>
    </div>
  );
}

export default LoginPage;