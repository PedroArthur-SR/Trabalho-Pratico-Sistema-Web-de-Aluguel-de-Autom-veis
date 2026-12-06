import { useState } from 'react';
import CampoTexto from '../common/CampoTexto';
import CampoSelect from '../common/CampoSelect';
import Mensagem from '../common/Mensagem';

const VAZIO = { nome: '', email: '', senha: '', endereco: '', cnpj: '', tipo: '' };
const TIPOS = [
  { valor: 'EMPRESA', rotulo: 'Empresa' },
  { valor: 'BANCO', rotulo: 'Banco' },
];

function AgenteForm({ onSalvar, onCancelar }) {
  const [dados, setDados] = useState(VAZIO);
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);

  function alterarCampo(e) {
    const { name, value } = e.target;
    setDados({ ...dados, [name]: value });
  }

  function alterarCnpj(e) {
    setDados({ ...dados, cnpj: e.target.value.replace(/\D/g, '') });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setSalvando(true);
    try {
      await onSalvar(dados);
    } catch (err) {
      setErro(err.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <form className="form-cliente" onSubmit={handleSubmit}>
      <h3>Cadastro de agente</h3>
      <CampoTexto rotulo="Nome da empresa/banco" nome="nome" valor={dados.nome} onChange={alterarCampo} required />
      <CampoTexto rotulo="E-mail" nome="email" tipo="email" valor={dados.email} onChange={alterarCampo} required />
      <CampoTexto rotulo="Senha (mínimo 8 caracteres)" nome="senha" tipo="password" valor={dados.senha} onChange={alterarCampo} minLength={8} required />
      <CampoTexto rotulo="Endereço" nome="endereco" valor={dados.endereco} onChange={alterarCampo} required />
      <CampoTexto rotulo="CNPJ (14 dígitos)" nome="cnpj" valor={dados.cnpj} onChange={alterarCnpj} maxLength={14} required />
      <CampoSelect rotulo="Tipo" nome="tipo" valor={dados.tipo} onChange={alterarCampo} opcoes={TIPOS} required />
      <Mensagem tipo="erro" texto={erro} />
      <div className="form-botoes">
        <button type="submit" className="btn" disabled={salvando}>
          {salvando ? 'Salvando...' : 'Cadastrar'}
        </button>
        {onCancelar && (
          <button type="button" className="btn btn-secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default AgenteForm;