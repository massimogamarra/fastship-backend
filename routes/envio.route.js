const express = require('express');
const router = express.Router();
const envioController = require('../controllers/envio.controller');

router.post('/', envioController.crearEnvio);
router.get('/', envioController.obtenerEnvios);
router.get('/:id', envioController.obtenerEnvioPorId);
router.put('/:id/estado', envioController.actualizarEstado);
router.delete('/:id', envioController.eliminarEnvio);

module.exports = router;