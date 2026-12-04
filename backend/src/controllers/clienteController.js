const Cliente = require('../models/Cliente');
function tratarErro(erro, res) {
  if (erro.name === 'ValidationError') {
    const mensagens = Object.values(erro.errors).map((e) => e.message);
    return res.status(400).json({ erros: mensagens });
  }
  if (erro.code === 11000) {
    return res.status(409).json({ erro: 'Já existe um cliente com esse CPF' });
  }
  if (erro.name === 'CastError') {
    return res.status(400).json({ erro: 'ID inválido' });
  }
  console.error(erro);
  return res.status(500).json({ erro: 'Erro interno do servidor' });
}

exports.criar = async (req, res) => {
  try {
    const cliente = await Cliente.create(req.body);
    res.status(201).json(cliente);
  } catch (erro) {
    tratarErro(erro, res);
  }
};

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
    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) return res.status(404).json({ erro: 'Cliente não encontrado' });
    res.json(cliente);
  } catch (erro) {
    tratarErro(erro, res);
  }
};

// UPDATE
exports.atualizar = async (req, res) => {
  try {
    const cliente = await Cliente.findByIdAndUpdate(req.params.id, req.body, {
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
    const cliente = await Cliente.findByIdAndDelete(req.params.id);
    if (!cliente) return res.status(404).json({ erro: 'Cliente não encontrado' });
    res.json({ mensagem: 'Cliente excluído com sucesso' });
  } catch (erro) {
    tratarErro(erro, res);
  }
};