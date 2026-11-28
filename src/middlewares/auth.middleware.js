const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario.model');

const protegerRuta = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        mensaje: 'Acceso denegado. No se proporcionó un token válido',
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const usuario = await Usuario.findById(decoded.id).select('-password');
    if (!usuario) {
      return res.status(401).json({
        mensaje: 'Token inválido: el usuario no existe',
      });
    }

    req.usuario = usuario;
    next();
  } catch (error) {
    return res.status(401).json({
      mensaje: 'Token inválido o expirado',
    });
  }
};

module.exports = protegerRuta;