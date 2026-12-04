const mongoose = require('mongoose');
const vinculoSchema = new mongoose.Schema(
  {
    entidadeEmpregadora: { type: String, required: true, trim: true },
    rendimento: { type: Number, required: true, min: 0 },
  },
  { _id: false } 
);

const clienteSchema = new mongoose.Schema(
  {
    nome: { type: String, required: [true, 'Nome é obrigatório'], trim: true },
    cpf: {
      type: String,
      required: [true, 'CPF é obrigatório'],
      unique: true,
      trim: true,
      match: [/^\d{11}$/, 'CPF deve ter 11 dígitos, somente números'],
    },
    rg: { type: String, required: [true, 'RG é obrigatório'], trim: true },
    endereco: { type: String, required: [true, 'Endereço é obrigatório'], trim: true },
    profissao: { type: String, required: [true, 'Profissão é obrigatória'], trim: true },
    vinculos: {
      type: [vinculoSchema],
      default: [],
      validate: {
        validator: (lista) => lista.length <= 3,
        message: 'Um cliente pode ter no máximo 3 vínculos empregatícios',
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cliente', clienteSchema);