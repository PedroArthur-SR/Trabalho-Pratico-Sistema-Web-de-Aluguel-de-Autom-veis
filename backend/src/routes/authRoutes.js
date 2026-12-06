const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { autenticar } = require('../middlewares/auth');

router.post('/cadastro/cliente', authController.cadastrarCliente);
router.post('/cadastro/agente', authController.cadastrarAgente);
router.post('/login', authController.login);
router.get('/me', autenticar, authController.me);

module.exports = router;