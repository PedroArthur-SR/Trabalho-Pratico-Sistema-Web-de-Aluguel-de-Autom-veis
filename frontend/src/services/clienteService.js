import { requisicao } from './api';

export const listarClientes = () => requisicao('/clientes');
export const buscarCliente = (id) => requisicao(`/clientes/${id}`);
export const atualizarCliente = (id, dados) =>
  requisicao(`/clientes/${id}`, { metodo: 'PUT', corpo: dados });
export const excluirCliente = (id) => requisicao(`/clientes/${id}`, { metodo: 'DELETE' });