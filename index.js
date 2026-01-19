const express = require('express');
const app = express();
const cors = require('cors');

const estudiantesRoutes = require('./routes/estudiantesRouters.js');
const profesoresRoutes = require('./routes/profesoresRouters.js');
const cursosRoutes = require('./routes/cursosRouters.js');

//Middleware
app.use(express.json()); //Para json
app.use(cors());


app.get('/', (req, res) => {
  res.send('Hola Mundo');
});

app.use('/estudiantes', estudiantesRoutes);
app.use('/profesores', profesoresRoutes);
app.use('/cursos', cursosRoutes);

const PUERTO = process.env.PORT || 6500;

app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en el Puerto ${PUERTO}`);
});
