function tratarErro(erro, res) {
  if (erro.name === 'ValidationError') {
    const mensagens = Object.values(erro.errors).map((e) => e.message);
    return res.status(400).json({ erros: mensagens });
  }
  if (erro.code === 11000) {
    const campo = Object.keys(erro.keyPattern || {})[0];
    const nomes = { cpf: 'CPF', cnpj: 'CNPJ', email: 'e-mail' };
    return res.status(409).json({ erro: `Já existe um cadastro com esse ${nomes[campo] || 'dado'}` });
  }
  if (erro.name === 'CastError') {
    return res.status(400).json({ erro: 'ID inválido' });
  }
  console.error(erro);
  return res.status(500).json({ erro: 'Erro interno do servidor' });
}

module.exports = tratarErro;