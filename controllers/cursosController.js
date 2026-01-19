const db = require('../databases/conexion.js');

class CursosController {

    // GET /cursos
    consultar(req, res) {
        db.query('SELECT * FROM cursos', (err, rows) => {
            if (err) {
                return res.status(400).send(err);
            }
            res.status(200).json(rows);
        });
    }

    // GET /cursos/:id
    consultarDetalle(req, res) {
        const { id } = req.params;

        db.query('SELECT * FROM cursos WHERE id = ?', [id], (err, rows) => {
            if (err) {
                return res.status(400).send(err);
            }

            if (rows.length === 0) {
                return res.status(404).json({ mensaje: 'Curso no encontrado' });
            }

            res.status(200).json(rows[0]);
        });
    }

    // POST /cursos
    ingresar(req, res) {
        const { nombre, descripcion, profesor_id } = req.body;

        if (!nombre || !descripcion || !profesor_id) {
            return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
        }

        db.query(
            'INSERT INTO cursos (nombre, descripcion, profesor_id) VALUES (?, ?, ?)',
            [nombre, descripcion, profesor_id],
            (err, result) => {
                if (err) {
                    return res.status(400).send(err.message);
                }

                res.status(201).json({ id: result.insertId });
            }
        );
    }

    // PUT /cursos/:id
    actualizar(req, res) {
        const { id } = req.params;
        const { nombre, descripcion, profesor_id } = req.body;

        if (!nombre || !descripcion || !profesor_id) {
            return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
        }

        db.query(
            'UPDATE cursos SET nombre = ?, descripcion = ?, profesor_id = ? WHERE id = ?',
            [nombre, descripcion, profesor_id, id],
            (err, result) => {
                if (err) {
                    return res.status(400).send(err);
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({ mensaje: 'Curso no encontrado' });
                }

                res.status(200).json({ mensaje: 'Curso actualizado correctamente' });
            }
        );
    }

    // DELETE /cursos/:id
    borrar(req, res) {
        const { id } = req.params;

        db.query(
            'DELETE FROM cursos WHERE id = ?',
            [id],
            (err, result) => {
                if (err) {
                    return res.status(400).send(err);
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({ mensaje: 'Curso no encontrado' });
                }

                res.status(200).json({ mensaje: 'Curso eliminado correctamente' });
            }
        );
    }

    // POST 
    asociarEstudiantes(req, res) {
        const { curso_id, estudiante_id } = req.body;

        if (!estudiante_id) {
            return res.status(400).json({ mensaje: 'estudiante_id es obligatorio' });
        }

        db.query(
            'INSERT INTO cursos_estudiantes (curso_id, estudiante_id) VALUES (?, ?)',
            [curso_id, estudiante_id],
            (err, rows) => {
                if (err) {
                    return res.status(400).send(err.message);
                }

                res.status(201).json({
                    mensaje: 'Estudiante asociado correctamente'
                });
            }
        );
    }
}

module.exports = new CursosController();
