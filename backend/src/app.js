const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/authRoutes');
const clienteRoutes = require('./routes/clienteRoutes');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '100kb' }));

const limitadorAuth = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  message: { erro: 'Muitas tentativas. Tente novamente em alguns minutos.' },
});

app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Aluguel de Automóveis no ar' });
});

app.use('/auth', limitadorAuth, authRoutes);
app.use('/clientes', clienteRoutes);

module.exports = app;