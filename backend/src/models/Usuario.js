const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema(
  {
    nome: { type: String, required: [true, 'Nome é obrigatório'], trim: true },
    endereco: { type: String, required: [true, 'Endereço é obrigatório'], trim: true },
    email: {
      type: String,
      required: [true, 'E-mail é obrigatório'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'E-mail inválido'],
    },
    senhaHash: { type: String, required: true, select: false },
  },
  {
    discriminatorKey: 'perfil',
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.senhaHash;
        delete ret.__v;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Usuario', usuarioSchema);