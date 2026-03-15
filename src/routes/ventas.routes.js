const { Router } = require('express');
const { body }   = require('express-validator');
const VentasController = require('../controllers/ventas.controller');
const { verifyToken }  = require('../middlewares/auth.middleware');

const router = Router();

router.use(verifyToken);

// GET  /api/ventas               – listar ventas (?limit=50)
router.get('/',           VentasController.listar);

// GET  /api/ventas/resumen-hoy   – totales del día
router.get('/resumen-hoy', VentasController.resumenHoy);

// GET  /api/ventas/rango         – por fechas (?desde=YYYY-MM-DD&hasta=YYYY-MM-DD)
router.get('/rango',       VentasController.porRango);

// GET  /api/ventas/:id           – detalle de una venta
router.get('/:id',         VentasController.obtener);

// POST /api/ventas               – registrar venta
router.post(
  '/',
  [
    body('items').isArray({ min: 1 }).withMessage('Debe incluir al menos un producto'),
    body('items.*.producto_id').isInt({ min: 1 }).withMessage('producto_id inválido'),
    body('items.*.cantidad').isInt({ min: 1 }).withMessage('cantidad debe ser >= 1'),
    body('metodo_pago').optional().isIn(['efectivo', 'transferencia', 'otro']),
  ],
  VentasController.registrar
);

module.exports = router;