const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');
const Cliente = require('../models/Cliente');
const Agente = require('../models/Agente');
const tratarErro = require('../utils/tratarErro');

function gerarToken(usuario) {
  return jwt.sign(
    { id: usuario._id, perfil: usuario.perfil },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
  );
}

function validarSenha(senha) {
  if (typeof senha !== 'string' || senha.length < 8) {
    return 'A senha deve ter pelo menos 8 caracteres';
  }
  return null;
}

exports.cadastrarCliente = async (req, res) => {
  try {
    const { nome, email, senha, endereco, cpf, rg, profissao, vinculos } = req.body;

    const erroSenha = validarSenha(senha);
    if (erroSenha) return res.status(400).json({ erro: erroSenha });

    const senhaHash = await bcrypt.hash(senha, 10);
    const cliente = await Cliente.create({
      nome, email, senhaHash, endereco, cpf, rg, profissao, vinculos,
    });

    res.status(201).json({ usuario: cliente, token: gerarToken(cliente) });
  } catch (erro) {
    tratarErro(erro, res);
  }
};

exports.cadastrarAgente = async (req, res) => {
  try {
    const { nome, email, senha, endereco, cnpj, tipo } = req.body;

    const erroSenha = validarSenha(senha);
    if (erroSenha) return res.status(400).json({ erro: erroSenha });

    const senhaHash = await bcrypt.hash(senha, 10);
    const agente = await Agente.create({ nome, email, senhaHash, endereco, cnpj, tipo });

    res.status(201).json({ usuario: agente, token: gerarToken(agente) });
  } catch (erro) {
    tratarErro(erro, res);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (typeof email !== 'string' || typeof senha !== 'string') {
      return res.status(400).json({ erro: 'E-mail e senha são obrigatórios' });
    }

    const usuario = await Usuario.findOne({ email: email.trim().toLowerCase() }).select('+senhaHash');
    const senhaConfere = usuario && (await bcrypt.compare(senha, usuario.senhaHash));

    if (!senhaConfere) {
      return res.status(401).json({ erro: 'E-mail ou senha inválidos' });
    }

    res.json({ usuario, token: gerarToken(usuario) });
  } catch (erro) {
    tratarErro(erro, res);
  }
};

exports.me = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.usuario.id);
    res.json(usuario);
  } catch (erro) {
    tratarErro(erro, res);
  }
};