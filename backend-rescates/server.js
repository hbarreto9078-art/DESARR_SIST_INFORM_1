require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const rescatesRoutes = require('./routes/rescates');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/rescates', rescatesRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: 'API del Sistema de Control de Rescate funcionando correctamente' });
});

// Conexión a MongoDB y encendido del servidor
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Conectado a MongoDB exitosamente');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error al conectar a MongoDB:', error.message);
  });