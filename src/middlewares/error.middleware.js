const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // ID de MongoDB con formato inválido (CastError)
  if (err.name === 'CastError') {
    return res.status(400).json({
      mensaje: 'El formato del ID proporcionado no es válido',
    });
  }

  // Error de validación de Mongoose
  if (err.name === 'ValidationError') {
    const errores = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      mensaje: 'Error de validación en los datos enviados',
      errores,
    });
  }

  // Error de clave duplicada en MongoDB (ej: email único)
  if (err.code === 11000) {
    const campo = Object.keys(err.keyValue || {}).join(', ');
    return res.status(409).json({
      mensaje: `Ya existe un registro con ese valor en: ${campo}`,
    });
  }

  // JSON mal formado en el body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      mensaje: 'El cuerpo de la solicitud no tiene un JSON válido',
    });
  }

  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    mensaje: err.message || 'Error interno del servidor',
  });
};

module.exports = errorHandler;