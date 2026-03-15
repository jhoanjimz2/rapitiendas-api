const { Router } = require('express');
const InventarioController = require('../controllers/inventario.controller');
const { verifyToken }      = require('../middlewares/auth.middleware');

const router = Router();

router.use(verifyToken);

// GET  /api/inventario                          – inventario completo
router.get('/',          InventarioController.listar);

// GET  /api/inventario/stock-bajo               – productos con stock bajo
router.get('/stock-bajo', InventarioController.stockBajo);

// GET  /api/inventario/:producto_id             – inventario de un producto
router.get('/:producto_id', InventarioController.obtenerPorProducto);

// PUT  /api/inventario/:producto_id             – actualizar stock
router.put('/:producto_id', InventarioController.actualizar);

module.exports = router;