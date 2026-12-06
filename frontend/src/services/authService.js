import { requisicao } from './api';

export const login = (email, senha) =>
  requisicao('/auth/login', { metodo: 'POST', corpo: { email, senha } });

export const cadastrarCliente = (dados) =>
  requisicao('/auth/cadastro/cliente', { metodo: 'POST', corpo: dados });

export const cadastrarAgente = (dados) =>
  requisicao('/auth/cadastro/agente', { metodo: 'POST', corpo: dados });

export const buscarMeusDados = () => requisicao('/auth/me');