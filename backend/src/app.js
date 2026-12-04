const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());  
app.use(express.json());  
app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Aluguel de Automóveis no ar' });
});

const clienteRoutes = require('./routes/clienteRoutes');
app.use('/clientes', clienteRoutes);

module.exports = app;