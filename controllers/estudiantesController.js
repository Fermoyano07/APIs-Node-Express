const db = require('../databases/conexion.js');

class EstudiantesController {

    // GET /estudiantes
    consultar(req, res) {
        db.query('SELECT * FROM estudiantes', (err, rows) => {
            if (err) {
                return res.status(400).send(err);
            }
            res.status(200).json(rows);
        });
    }

    // GET /estudiantes/:id
    consultarDetalle(req, res) {
        const { id } = req.params;

        db.query('SELECT * FROM estudiantes WHERE id = ?', [id], (err, rows) => {
            if (err) {
                return res.status(400).send(err);
            }

            if (rows.length === 0) {
                return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
            }

            res.status(200).json(rows[0]);
        });
    }

    // POST /estudiantes
    ingresar(req, res) {
        const { dni, nombre, apellido, email } = req.body;

        if (!dni || !nombre || !apellido || !email) {
            return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
        }

        db.query(
            'INSERT INTO estudiantes (dni, nombre, apellido, email) VALUES (?, ?, ?, ?)',
            [dni, nombre, apellido, email],
            (err, result) => {
                if (err) {
                    return res.status(400).send(err);
                }

                res.status(201).json({ id: result.insertId });
            }
        );
    }

    // PUT /estudiantes/:id
    actualizar(req, res) {
        const { id } = req.params;
        const { dni, nombre, apellido, email } = req.body;

        if (!dni || !nombre || !apellido || !email) {
            return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
        }

        db.query(
            'UPDATE estudiantes SET dni = ?, nombre = ?, apellido = ?, email = ? WHERE id = ?',
            [dni, nombre, apellido, email, id],
            (err, result) => {
                if (err) {
                    return res.status(400).send(err);
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
                }

                res.status(200).json({ mensaje: 'Estudiante actualizado correctamente' });
            }
        );
    }

    // DELETE /estudiantes/:id
    borrar(req, res) {
        const { id } = req.params;

        db.query(
            'DELETE FROM estudiantes WHERE id = ?',
            [id],
            (err, result) => {
                if (err) {
                    return res.status(400).send(err);
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
                }

                res.status(200).json({ mensaje: 'Estudiante eliminado correctamente' });
            }
        );
    }
}

module.exports = new EstudiantesController();
