const express = require('express');
const cors = require('cors');
const usuariosRoutes = require('./api/routes/usuarios');

const app = express();
const PORT = 3000;

// Middlewares
app.use(express.json());
app.use(cors());

// Ruta principal de prueba
app.get('/', (req, res) => {
  res.send('¡Hola desde Express!');
});

// Rutas de la API
app.use('/usuarios', usuariosRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});