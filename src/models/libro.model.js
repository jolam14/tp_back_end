const mongoose = require('mongoose');

const libroSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true,
    },
    autor: {
      type: String,
      required: [true, 'El autor es obligatorio'],
      trim: true,
    },
    anioPublicacion: {
      type: Number,
      min: [1000, 'El año debe ser válido'],
      max: [2100, 'El año no puede ser mayor a 2100'],
    },
    genero: {
      type: String,
      trim: true,
      default: 'General',
    },
    leido: {
      type: Boolean,
      default: false,
    },
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Libro', libroSchema);