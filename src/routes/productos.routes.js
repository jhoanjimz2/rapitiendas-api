const { Router } = require('express');
const { body }   = require('express-validator');
const ProductosController = require('../controllers/productos.controller');
const { verifyToken }     = require('../middlewares/auth.middleware');

const router = Router();

// Todas las rutas requieren autenticación
router.use(verifyToken);

// GET  /api/productos          – listar / buscar (?q=nombre)
router.get('/',    ProductosController.listar);

// GET  /api/productos/:id      – obtener uno
router.get('/:id', ProductosController.obtener);

// POST /api/productos          – crear
router.post(
  '/',
  [
    body('nombre').trim().notEmpty().withMessage('El nombre es requerido'),
    body('precio').isFloat({ min: 0 }).withMessage('El precio debe ser un número positivo'),
  ],
  ProductosController.crear
);

// PUT  /api/productos/:id      – actualizar
router.put(
  '/:id',
  [
    body('nombre').optional().trim().notEmpty().withMessage('El nombre no puede estar vacío'),
    body('precio').optional().isFloat({ min: 0 }).withMessage('El precio debe ser un número positivo'),
  ],
  ProductosController.actualizar
);

// DELETE /api/productos/:id   – eliminar (soft delete)
router.delete('/:id', ProductosController.eliminar);

module.exports = router;