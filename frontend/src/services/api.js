const API_URL = 'http://localhost:3001';
const CHAVE_TOKEN = 'token';

export const getToken = () => localStorage.getItem(CHAVE_TOKEN);
export const salvarToken = (token) => localStorage.setItem(CHAVE_TOKEN, token);
export const removerToken = () => localStorage.removeItem(CHAVE_TOKEN);

let aoExpirar = null;
export const definirAoExpirar = (fn) => {
  aoExpirar = fn;
};

export async function requisicao(caminho, { metodo = 'GET', corpo } = {}) {
  const headers = {};
  if (corpo) headers['Content-Type'] = 'application/json';
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let resposta;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      method: metodo,
      headers,
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
  } catch {
    throw new Error('Não foi possível conectar ao servidor');
  }

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    if (resposta.status === 401 && token && aoExpirar) aoExpirar();
    const mensagem = dados.erros ? dados.erros.join(', ') : dados.erro;
    throw new Error(mensagem || 'Erro ao comunicar com o servidor');
  }
  return dados;
}