import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ClienteForm from '../components/clientes/ClienteForm';
import AgenteForm from '../components/agentes/AgenteForm';

function CadastroPage() {
  const { usuario, cadastrar } = useAuth();
  const [tipo, setTipo] = useState('cliente');

  if (usuario) return <Navigate to="/" replace />;

  const salvar = (dados) => cadastrar(tipo, dados);

  return (
    <div>
      <h2>Cadastro</h2>

      <div className="abas">
        <button className={`btn ${tipo === 'cliente' ? '' : 'btn-secundario'}`} onClick={() => setTipo('cliente')}>
          Sou cliente
        </button>
        <button className={`btn ${tipo === 'agente' ? '' : 'btn-secundario'}`} onClick={() => setTipo('agente')}>
          Sou agente (empresa ou banco)
        </button>
      </div>

      {tipo === 'cliente' ? (
        <ClienteForm modo="cadastro" onSalvar={salvar} />
      ) : (
        <AgenteForm onSalvar={salvar} />
      )}

      <p>
        Já tem cadastro? <Link to="/login">Entrar</Link>
      </p>
    </div>
  );
}

export default CadastroPage;