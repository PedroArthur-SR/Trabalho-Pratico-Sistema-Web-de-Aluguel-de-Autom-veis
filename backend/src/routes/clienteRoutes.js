const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/clienteController');
const { autenticar, autorizar } = require('../middlewares/auth');

router.use(autenticar);

router.get('/', autorizar('Agente'), clienteController.listar);
router.get('/:id', autorizar('Cliente', 'Agente'), clienteController.buscarPorId);
router.put('/:id', autorizar('Cliente'), clienteController.atualizar);
router.delete('/:id', autorizar('Cliente'), clienteController.excluir);

module.exports = router;