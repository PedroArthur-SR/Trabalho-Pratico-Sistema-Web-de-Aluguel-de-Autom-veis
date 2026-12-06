import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { buscarCliente, atualizarCliente, excluirCliente } from '../services/clienteService';
import Mensagem from '../components/common/Mensagem';
import ClienteForm from '../components/clientes/ClienteForm';
import ExcluirConta from '../components/clientes/ExcluirConta';

function PerfilPage() {
  const { usuario, atualizarUsuario, sair } = useAuth();
  const navigate = useNavigate();
  const [cliente, setCliente] = useState(null);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  useEffect(() => {
    buscarCliente(usuario._id)
      .then(setCliente)
      .catch((e) => setErro(e.message));
  }, [usuario._id]);

  async function salvar(dados) {
    setSucesso('');
    const atualizado = await atualizarCliente(usuario._id, dados);
    setCliente(atualizado);
    atualizarUsuario(atualizado);
    setSucesso('Dados atualizados com sucesso');
  }

  async function excluirConta() {
    setErro('');
    try {
      await excluirCliente(usuario._id);
      sair();
      navigate('/login');
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <div>
      <h2>Meu perfil</h2>
      <Mensagem tipo="erro" texto={erro} />
      <Mensagem tipo="sucesso" texto={sucesso} />

      {cliente ? (
        <>
          <ClienteForm cliente={cliente} modo="edicao" onSalvar={salvar} />
          <ExcluirConta onExcluir={excluirConta} />
        </>
      ) : (
        !erro && <p>Carregando...</p>
      )}
    </div>
  );
}

export default PerfilPage;