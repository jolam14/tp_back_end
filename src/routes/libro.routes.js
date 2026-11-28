const { Router } = require('express');
const protegerRuta = require('../middlewares/auth.middleware');
const {
  obtenerLibros,
  obtenerLibroPorId,
  crearLibro,
  actualizarLibro,
  eliminarLibro,
} = require('../controllers/libro.controller');

const router = Router();

// Todas las rutas de libros requieren JWT válido
router.use(protegerRuta);

router.get('/', obtenerLibros);
router.get('/:id', obtenerLibroPorId);
router.post('/', crearLibro);
router.put('/:id', actualizarLibro);
router.patch('/:id', actualizarLibro);
router.delete('/:id', eliminarLibro);

module.exports = router;





