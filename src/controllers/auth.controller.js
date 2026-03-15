const { validationResult } = require('express-validator');
const AuthService = require('../services/auth.service');

const AuthController = {
  register: async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(422).json({ ok: false, errors: errors.array() });

      const usuario = await AuthService.register(req.body);
      res.status(201).json({ ok: true, data: usuario });
    } catch (err) { next(err); }
  },

  login: async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(422).json({ ok: false, errors: errors.array() });

      const result = await AuthService.login(req.body);
      res.json({ ok: true, data: result });
    } catch (err) { next(err); }
  },

  me: (req, res) => {
    res.json({ ok: true, data: req.user });
  },
};

module.exports = AuthController;