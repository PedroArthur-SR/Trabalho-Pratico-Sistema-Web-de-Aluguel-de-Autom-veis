const Cliente = require('../models/Cliente');
const tratarErro = require('../utils/tratarErro');

const CAMPOS_EDITAVEIS = ['nome', 'endereco', 'rg', 'profissao', 'vinculos'];

function ehODono(req) {
  return req.usuario.id === req.params.id;
}

exports.listar = async (req, res) => {
  try {
    const clientes = await Cliente.find().sort({ nome: 1 });
    res.json(clientes);
  } catch (erro) {
    tratarErro(erro, res);
  }
};

exports.buscarPorId = async (req, res) => {
  try {
    if (req.usuario.perfil === 'Cliente' && !ehODono(req)) {
      return res.status(403).json({ erro: 'Você só pode consultar o seu próprio cadastro' });
    }
    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) return res.status(404).json({ erro: 'Cliente não encontrado' });
    res.json(cliente);
  } catch (erro) {
    tratarErro(erro, res);
  }
};

exports.atualizar = async (req, res) => {
  try {
    if (!ehODono(req)) {
      return res.status(403).json({ erro: 'Você só pode editar o seu próprio cadastro' });
    }

    const alteracoes = {};
    for (const campo of CAMPOS_EDITAVEIS) {
      if (req.body[campo] !== undefined) alteracoes[campo] = req.body[campo];
    }

    const cliente = await Cliente.findByIdAndUpdate(req.params.id, alteracoes, {
      new: true,
      runValidators: true,
    });
    if (!cliente) return res.status(404).json({ erro: 'Cliente não encontrado' });
    res.json(cliente);
  } catch (erro) {
    tratarErro(erro, res);
  }
};

exports.excluir = async (req, res) => {
  try {
    if (!ehODono(req)) {
      return res.status(403).json({ erro: 'Você só pode excluir a sua própria conta' });
    }
    const cliente = await Cliente.findByIdAndDelete(req.params.id);
    if (!cliente) return res.status(404).json({ erro: 'Cliente não encontrado' });
    res.json({ mensagem: 'Conta excluída com sucesso' });
  } catch (erro) {
    tratarErro(erro, res);
  }
};