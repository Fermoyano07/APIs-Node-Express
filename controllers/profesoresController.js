const db = require('../databases/conexion.js');

class profesoresController {
    constructor(){

    }

    consultar(req, res) {
        res.json({msg: 'Consulta de profesores'});
    }
    
    consultarDetalle(req, res) {
        const { id } = req.params;
        res.json({msg: `Consulta de profesor con id ${id}`});;
    }

    ingresar(req, res) {
        res.json({msg: 'Alta de profesores'});
    }
    
    actualizar(req, res) {
        res.json({msg: 'Actualizacion de profesor'});
    }

    borrar(req, res) {
        res.json({msg: 'Borrado de profesor'});
    }
}

module.exports = new profesoresController();