const { Router } = require('express');
const { registrarUsuario, loginUsuario } = require('../controllers/auth.controller');

const router = Router();

router.post('/register', registrarUsuario);
router.post('/login', loginUsuario);

module.exports = router;