import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as authService from '../services/authService';
import { getToken, salvarToken, removerToken, definirAoExpirar } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const sair = useCallback(() => {
    removerToken();
    setUsuario(null);
  }, []);

  useEffect(() => {
    definirAoExpirar(sair);
    if (!getToken()) {
      setCarregando(false);
      return;
    }
    authService
      .buscarMeusDados()
      .then(setUsuario)
      .catch(() => removerToken())
      .finally(() => setCarregando(false));
  }, [sair]);

  async function entrar(email, senha) {
    const { usuario: logado, token } = await authService.login(email, senha);
    salvarToken(token);
    setUsuario(logado);
  }

  async function cadastrar(tipoPerfil, dados) {
    const cadastro =
      tipoPerfil === 'agente' ? authService.cadastrarAgente : authService.cadastrarCliente;
    const { usuario: novo, token } = await cadastro(dados);
    salvarToken(token);
    setUsuario(novo);
  }

  const valor = { usuario, carregando, entrar, cadastrar, sair, atualizarUsuario: setUsuario };
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}