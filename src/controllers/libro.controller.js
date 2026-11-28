const mongoose = require('mongoose');
const Libro = require('../models/libro.model');

const esIdValido = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/libros
const obtenerLibros = async (req, res, next) => {
  try {
    const libros = await Libro.find({ usuario: req.usuario._id }).sort({ createdAt: -1 });
    return res.status(200).json({
      cantidad: libros.length,
      libros,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/libros/:id
const obtenerLibroPorId = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!esIdValido(id)) {
      return res.status(400).json({ mensaje: 'ID de libro no válido' });
    }

    const libro = await Libro.findById(id);
    if (!libro) {
      return res.status(404).json({ mensaje: 'Libro no encontrado' });
    }

    if (libro.usuario.toString() !== req.usuario._id.toString()) {
      return res.status(403).json({ mensaje: 'No tienes permiso para acceder a este libro' });
    }

    return res.status(200).json({ libro });
  } catch (error) {
    next(error);
  }
};

// POST /api/libros
const crearLibro = async (req, res, next) => {
  try {
    const { titulo, autor, anioPublicacion, genero, leido } = req.body;

    if (!titulo || typeof titulo !== 'string' || !titulo.trim()) {
      return res.status(400).json({ mensaje: 'El título es obligatorio y debe ser un texto' });
    }

    if (!autor || typeof autor !== 'string' || !autor.trim()) {
      return res.status(400).json({ mensaje: 'El autor es obligatorio y debe ser un texto' });
    }

    if (anioPublicacion !== undefined && typeof anioPublicacion !== 'number') {
      return res.status(400).json({ mensaje: 'El año de publicación debe ser un número' });
    }

    if (leido !== undefined && typeof leido !== 'boolean') {
      return res.status(400).json({ mensaje: 'El campo "leido" debe ser booleano (true/false)' });
    }

    const nuevoLibro = await Libro.create({
      titulo: titulo.trim(),
      autor: autor.trim(),
      anioPublicacion,
      genero: typeof genero === 'string' && genero.trim() ? genero.trim() : 'General',
      leido: leido ?? false,
      usuario: req.usuario._id,
    });

    return res.status(201).json({
      mensaje: 'Libro creado correctamente',
      libro: nuevoLibro,
    });
  } catch (error) {
    next(error);
  }
};

// PUT y PATCH /api/libros/:id
const actualizarLibro = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!esIdValido(id)) {
      return res.status(400).json({ mensaje: 'ID de libro no válido' });
    }

    const libro = await Libro.findById(id);
    if (!libro) {
      return res.status(404).json({ mensaje: 'Libro no encontrado' });
    }

    if (libro.usuario.toString() !== req.usuario._id.toString()) {
      return res.status(403).json({ mensaje: 'No tienes permiso para modificar este libro' });
    }

    const { titulo, autor, anioPublicacion, genero, leido } = req.body;

    // En PUT exigimos título y autor; en PATCH solo validamos si vienen en el body
    if (req.method === 'PUT') {
      if (!titulo || typeof titulo !== 'string' || !titulo.trim()) {
        return res.status(400).json({ mensaje: 'En PUT, el título es obligatorio' });
      }
      if (!autor || typeof autor !== 'string' || !autor.trim()) {
        return res.status(400).json({ mensaje: 'En PUT, el autor es obligatorio' });
      }
    }

    if (titulo !== undefined) {
      if (typeof titulo !== 'string' || !titulo.trim()) {
        return res.status(400).json({ mensaje: 'El título debe ser un texto no vacío' });
      }
      libro.titulo = titulo.trim();
    }

    if (autor !== undefined) {
      if (typeof autor !== 'string' || !autor.trim()) {
        return res.status(400).json({ mensaje: 'El autor debe ser un texto no vacío' });
      }
      libro.autor = autor.trim();
    }

    if (anioPublicacion !== undefined) {
      if (typeof anioPublicacion !== 'number') {
        return res.status(400).json({ mensaje: 'El año de publicación debe ser un número' });
      }
      libro.anioPublicacion = anioPublicacion;
    }

    if (genero !== undefined) {
      if (typeof genero !== 'string' || !genero.trim()) {
        return res.status(400).json({ mensaje: 'El género debe ser un texto no vacío' });
      }
      libro.genero = genero.trim();
    }

    if (leido !== undefined) {
      if (typeof leido !== 'boolean') {
        return res.status(400).json({ mensaje: 'El campo "leido" debe ser booleano' });
      }
      libro.leido = leido;
    }

    const libroActualizado = await libro.save();

    return res.status(200).json({
      mensaje: 'Libro actualizado correctamente',
      libro: libroActualizado,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/libros/:id
const eliminarLibro = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!esIdValido(id)) {
      return res.status(400).json({ mensaje: 'ID de libro no válido' });
    }

    const libro = await Libro.findById(id);
    if (!libro) {
      return res.status(404).json({ mensaje: 'Libro no encontrado' });
    }

    if (libro.usuario.toString() !== req.usuario._id.toString()) {
      return res.status(403).json({ mensaje: 'No tienes permiso para eliminar este libro' });
    }

    await libro.deleteOne();

    return res.status(200).json({
      mensaje: 'Libro eliminado correctamente',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  obtenerLibros,
  obtenerLibroPorId,
  crearLibro,
  actualizarLibro,
  eliminarLibro,
};