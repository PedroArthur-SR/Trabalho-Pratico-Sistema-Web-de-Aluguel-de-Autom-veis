import { useState } from 'react';
import CampoTexto from '../common/CampoTexto';
import Mensagem from '../common/Mensagem';
import VinculosEditor from './VinculosEditor';

const VAZIO = { nome: '', email: '', senha: '', cpf: '', rg: '', endereco: '', profissao: '', vinculos: [] };

// modo = 'cadastro' (tela de cadastro) ou 'edicao' (tela de perfil)
function ClienteForm({ cliente, modo = 'cadastro', onSalvar, onCancelar }) {
  const editando = modo === 'edicao';
  const [dados, setDados] = useState(cliente ? { ...VAZIO, ...cliente } : VAZIO);
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);

  function alterarCampo(e) {
    const { name, value } = e.target;
    setDados({ ...dados, [name]: value });
  }

  function alterarCpf(e) {
    setDados({ ...dados, cpf: e.target.value.replace(/\D/g, '') });
  }

  function adicionarVinculo() {
    setDados({ ...dados, vinculos: [...dados.vinculos, { entidadeEmpregadora: '', rendimento: '' }] });
  }

  function alterarVinculo(indice, campo, valor) {
    const vinculos = dados.vinculos.map((v, i) => (i === indice ? { ...v, [campo]: valor } : v));
    setDados({ ...dados, vinculos });
  }

  function removerVinculo(indice) {
    setDados({ ...dados, vinculos: dados.vinculos.filter((_, i) => i !== indice) });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setSalvando(true);

    const payload = {
      nome: dados.nome,
      rg: dados.rg,
      endereco: dados.endereco,
      profissao: dados.profissao,
      vinculos: dados.vinculos.map((v) => ({
        entidadeEmpregadora: v.entidadeEmpregadora,
        rendimento: Number(v.rendimento),
      })),
    };
    // E-mail, senha e CPF só são enviados no cadastro (não são editáveis depois)
    if (!editando) {
      payload.email = dados.email;
      payload.senha = dados.senha;
      payload.cpf = dados.cpf;
    }

    try {
      await onSalvar(payload);
    } catch (err) {
      setErro(err.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <form className="form-cliente" onSubmit={handleSubmit}>
      <h3>{editando ? 'Meus dados' : 'Cadastro de cliente'}</h3>

      <CampoTexto rotulo="Nome" nome="nome" valor={dados.nome} onChange={alterarCampo} required />
      <CampoTexto rotulo="E-mail" nome="email" tipo="email" valor={dados.email} onChange={alterarCampo} disabled={editando} required />
      {!editando && (
        <CampoTexto rotulo="Senha (mínimo 8 caracteres)" nome="senha" tipo="password" valor={dados.senha} onChange={alterarCampo} minLength={8} required />
      )}
      <CampoTexto rotulo="CPF (11 dígitos)" nome="cpf" valor={dados.cpf} onChange={alterarCpf} maxLength={11} disabled={editando} required />
      <CampoTexto rotulo="RG" nome="rg" valor={dados.rg} onChange={alterarCampo} required />
      <CampoTexto rotulo="Endereço" nome="endereco" valor={dados.endereco} onChange={alterarCampo} required />
      <CampoTexto rotulo="Profissão" nome="profissao" valor={dados.profissao} onChange={alterarCampo} required />

      <VinculosEditor vinculos={dados.vinculos} onAdicionar={adicionarVinculo} onAlterar={alterarVinculo} onRemover={removerVinculo} />

      <Mensagem tipo="erro" texto={erro} />

      <div className="form-botoes">
        <button type="submit" className="btn" disabled={salvando}>
          {salvando ? 'Salvando...' : editando ? 'Salvar alterações' : 'Cadastrar'}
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

export default ClienteForm;