const db = require('../databases/conexion.js');

class ProfesoresController {

    // GET /profesores
    consultar(req, res) {
        db.query('SELECT * FROM profesores', (err, rows) => {
            if (err) {
                return res.status(400).send(err);
            }
            res.status(200).json(rows);
        });
    }

    // GET /profesores/:id
    consultarDetalle(req, res) {
        const { id } = req.params;

        db.query('SELECT * FROM profesores WHERE id = ?', [id], (err, rows) => {
            if (err) {
                return res.status(400).send(err);
            }

            if (rows.length === 0) {
                return res.status(404).json({ mensaje: 'Profesor no encontrado' });
            }

            res.status(200).json(rows[0]);
        });
    }

    // POST /profesores
    ingresar(req, res) {
        const { dni, nombre, apellido, email, profesion, telefono } = req.body;

        if (!dni || !nombre || !apellido || !email || !profesion || !telefono) {
            return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
        }

        db.query(
            `INSERT INTO profesores (dni, nombre, apellido, email, profesion, telefono)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [dni, nombre, apellido, email, profesion, telefono],
            (err, result) => {
                if (err) {
                    return res.status(400).send(err);
                }

                res.status(201).json({ id: result.insertId });
            }
        );
    }

    // PUT /profesores/:id
    actualizar(req, res) {
        const { id } = req.params;
        const { dni, nombre, apellido, email, profesion, telefono } = req.body;

        if (!dni || !nombre || !apellido || !email || !profesion || !telefono) {
            return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
        }

        db.query(
            `UPDATE profesores
             SET dni = ?, nombre = ?, apellido = ?, email = ?, profesion = ?, telefono = ?
             WHERE id = ?`,
            [dni, nombre, apellido, email, profesion, telefono, id],
            (err, result) => {
                if (err) {
                    return res.status(400).send(err);
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({ mensaje: 'Profesor no encontrado' });
                }

                res.status(200).json({ mensaje: 'Profesor actualizado correctamente' });
            }
        );
    }

    // DELETE /profesores/:id
    borrar(req, res) {
        const { id } = req.params;

        db.query(
            'DELETE FROM profesores WHERE id = ?',
            [id],
            (err, result) => {
                if (err) {
                    return res.status(400).send(err);
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({ mensaje: 'Profesor no encontrado' });
                }

                res.status(200).json({ mensaje: 'Profesor eliminado correctamente' });
            }
        );
    }
}

module.exports = new ProfesoresController();
