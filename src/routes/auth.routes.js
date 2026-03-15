const { Router } = require('express');
const { body }   = require('express-validator');
const AuthController   = require('../controllers/auth.controller');
const { verifyToken }  = require('../middlewares/auth.middleware');

const router = Router();

// POST /api/auth/register
router.post(
  '/register',
  [
    body('nombre').trim().notEmpty().withMessage('El nombre es requerido'),
    body('correo').isEmail().withMessage('Correo inválido'),
    body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
    body('rol').optional().isIn(['admin', 'vendedor']).withMessage('Rol inválido'),
  ],
  AuthController.register
);

// POST /api/auth/login
router.post(
  '/login',
  [
    body('correo').isEmail().withMessage('Correo inválido'),
    body('password').notEmpty().withMessage('La contraseña es requerida'),
  ],
  AuthController.login
);

// GET /api/auth/me  (requiere token)
router.get('/me', verifyToken, AuthController.me);

module.exports = router;