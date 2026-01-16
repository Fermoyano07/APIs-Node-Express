const express = require('express');
const app = express();

const estudiantesRoutes = require('./routes/estudiantesRouters.js');
const profesoresRoutes = require('./routes/profesoresRouters.js');

app.get('/', (req, res) => {
  res.send('Hola Mundo');
});

app.use('/estudiantes', estudiantesRoutes);
app.use('/profesores', profesoresRoutes);

const PUERTO = process.env.PORT || 6500;

app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en el Puerto ${PUERTO}`);
});
