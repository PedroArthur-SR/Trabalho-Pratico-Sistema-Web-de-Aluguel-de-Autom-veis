import { useState } from 'react';
import CampoTexto from '../common/CampoTexto';
import Mensagem from '../common/Mensagem';

function LoginForm({ onEntrar }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setEnviando(true);
    try {
      await onEntrar(email, senha);
    } catch (err) {
      setErro(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="form-cliente" onSubmit={handleSubmit}>
      <h3>Entrar</h3>
      <CampoTexto rotulo="E-mail" nome="email" tipo="email" valor={email} onChange={(e) => setEmail(e.target.value)} required />
      <CampoTexto rotulo="Senha" nome="senha" tipo="password" valor={senha} onChange={(e) => setSenha(e.target.value)} required />
      <Mensagem tipo="erro" texto={erro} />
      <div className="form-botoes">
        <button type="submit" className="btn" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </div>
    </form>
  );
}

export default LoginForm;