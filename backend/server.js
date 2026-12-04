require('dotenv').config();
const app = require('./src/app');
const conectarBanco = require('./src/config/db');

const PORT = process.env.PORT || 3001;

conectarBanco().then(() => {
  app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
});