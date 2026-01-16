const db = require('../databases/conexion.js');

class EstudiantesController {
    constructor(){

    }

    consultar(req, res) {
        res.json({msg: 'Consulta de estudiantes'});
    }
    
    consultarDetalle(req, res) {
        const { id } = req.params;
        res.json({msg: `Consulta de estudiante con id ${id}`});
    }

    ingresar(req, res) {
        res.json({msg: 'Alta de estudiantes'});
    }
    
    actualizar(req, res) {
        res.json({msg: 'Actualizacion de estudiante'});
    }

    borrar(req, res) {
        res.json({msg: 'Borrado de estudiante'});
    }
}

module.exports = new EstudiantesController();