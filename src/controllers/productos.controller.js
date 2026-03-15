const { validationResult } = require('express-validator');
const ProductosService = require('../services/productos.service');

const ProductosController = {
  listar: async (req, res, next) => {
    try {
      const { q } = req.query;
      const data = q ? await ProductosService.buscar(q) : await ProductosService.listar();
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },

  obtener: async (req, res, next) => {
    try {
      const data = await ProductosService.obtener(req.params.id);
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },

  crear: async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(422).json({ ok: false, errors: errors.array() });

      const data = await ProductosService.crear(req.body);
      res.status(201).json({ ok: true, data });
    } catch (err) { next(err); }
  },

  actualizar: async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(422).json({ ok: false, errors: errors.array() });

      const data = await ProductosService.actualizar(req.params.id, req.body);
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },

  eliminar: async (req, res, next) => {
    try {
      const data = await ProductosService.eliminar(req.params.id);
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },
};

module.exports = ProductosController;