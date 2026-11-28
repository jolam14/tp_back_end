const express = require('express');
const authRoutes = require('./routes/auth.routes');
const libroRoutes = require('./routes/libro.routes');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    mensaje: 'API de Gestión de Libros funcionando',
    endpoints: {
      registro: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      libros: '/api/libros (requiere Bearer Token JWT)',
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/libros', libroRoutes);

// Ruta no encontrada (404)
app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

// Middleware centralizado de errores
app.use(errorHandler);

module.exports = app;