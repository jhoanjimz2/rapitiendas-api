const InventarioService = require('../services/inventario.service');

const InventarioController = {
  listar: async (_req, res, next) => {
    try {
      const data = await InventarioService.listar();
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },

  stockBajo: async (_req, res, next) => {
    try {
      const data = await InventarioService.stockBajo();
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },

  obtenerPorProducto: async (req, res, next) => {
    try {
      const data = await InventarioService.obtenerPorProducto(req.params.producto_id);
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },

  actualizar: async (req, res, next) => {
    try {
      const data = await InventarioService.actualizar(req.params.producto_id, req.body);
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },
};

module.exports = InventarioController;