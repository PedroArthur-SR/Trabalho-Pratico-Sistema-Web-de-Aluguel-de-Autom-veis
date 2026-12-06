import { useEffect, useState } from 'react';
import { listarClientes } from '../services/clienteService';
import Mensagem from '../components/common/Mensagem';
import ClienteTabela from '../components/clientes/ClienteTabela';

function ClientesPage() {
  const [clientes, setClientes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    listarClientes()
      .then(setClientes)
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <div>
      <h2>Clientes</h2>
      <Mensagem tipo="erro" texto={erro} />
      {carregando ? <p>Carregando...</p> : <ClienteTabela clientes={clientes} />}
    </div>
  );
}

export default ClientesPage;