const { validationResult } = require('express-validator');
const VentasService = require('../services/ventas.service');

const VentasController = {
  listar: async (req, res, next) => {
    try {
      const limit = parseInt(req.query.limit) || 50;
      const data  = await VentasService.listar(limit);
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },

  obtener: async (req, res, next) => {
    try {
      const data = await VentasService.obtener(req.params.id);
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },

  resumenHoy: async (_req, res, next) => {
    try {
      const data = await VentasService.resumenHoy();
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },

  porRango: async (req, res, next) => {
    try {
      const { desde, hasta } = req.query;
      if (!desde || !hasta) {
        return res.status(422).json({ ok: false, message: 'Parámetros desde y hasta son requeridos' });
      }
      const data = await VentasService.porRango(desde, hasta);
      res.json({ ok: true, data });
    } catch (err) { next(err); }
  },

  registrar: async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(422).json({ ok: false, errors: errors.array() });

      const data = await VentasService.registrar({
        ...req.body,
        usuario_id: req.user.id,   // tomado del JWT
      });
      res.status(201).json({ ok: true, data });
    } catch (err) { next(err); }
  },
};

module.exports = VentasController;