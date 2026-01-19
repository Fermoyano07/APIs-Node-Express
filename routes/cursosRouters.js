const express = require('express');
const router = express.Router();

const cursosController = require('../controllers/cursosController');

router.get('/', cursosController.consultar);
router.post('/', cursosController.ingresar);

router.route('/:id')
    .get(cursosController.consultarDetalle)
    .put(cursosController.actualizar)
    .delete(cursosController.borrar);

router.post('/registrarEstudiante', cursosController.asociarEstudiantes);

module.exports = router;
