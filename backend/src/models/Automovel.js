const mongoose = require('mongoose');
const Usuario = require('./Usuario');

const automovelSchema = new mongoose.Schema(
  {
    marca: { type: String, required: [true, 'Marca é obrigatória'], trim: true },
    modelo: { type: String, required: [true, 'Modelo é obrigatório'], trim: true },
    ano: {
      type: Number,
      required: [true, 'Ano é obrigatório'],
      cast: 'Ano deve ser um número',
      validate: {
        validator: (ano) => Number.isInteger(ano) && ano >= 1900 && ano <= new Date().getFullYear() + 1,
        message: 'Ano inválido',
      },
    },
    placa: {
      type: String,
      required: [true, 'Placa é obrigatória'],
      unique: true,
      set: (valor) => (typeof valor === 'string' ? valor.replace(/[\s-]/g, '').toUpperCase() : valor),
      match: [/^[A-Z]{3}\d[A-Z0-9]\d{2}$/, 'Placa inválida (use ABC1234 ou ABC1D23)'],
    },
    idVeiculo: {
      type: String,
      required: [true, 'Matrícula/identificador do veículo é obrigatório'],
      unique: true,
      trim: true,
    },
    proprietarioAtual: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: [true, 'Proprietário é obrigatório'],
      validate: {
        validator: async (id) => Boolean(await Usuario.exists({ _id: id })),
        message: 'Proprietário não encontrado',
      },
    },
  },
  { timestamps: true, collection: 'automoveis' }
);

module.exports = mongoose.model('Automovel', automovelSchema);