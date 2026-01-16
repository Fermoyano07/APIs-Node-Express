const db = require('../databases/conexion.js');

class CursosController {
    constructor(){

    }

    consultar(req, res) {
        res.json({msg: 'Consulta de cursos'});
    }
    
    consultarDetalle(req, res) {
        const { id } = req.params;
        res.json({msg: `Consulta de curso con id ${id}`});
    }

    ingresar(req, res) {
        res.json({msg: 'Alta de curso'});
    }
    
    actualizar(req, res) {
        res.json({msg: 'Actualizacion de curso'});
    }

    borrar(req, res) {
        res.json({msg: 'Borrado de curso'});
    }
}

module.exports = new EstudiantesController();