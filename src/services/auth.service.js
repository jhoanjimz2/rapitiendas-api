const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const UsuarioModel = require('../models/usuario.model');

const AuthService = {
  /**
   * Registra un nuevo usuario.
   * Retorna { id, nombre, correo, rol }
   */
  register: async ({ nombre, correo, password, rol }) => {
    const existe = await UsuarioModel.findByCorreo(correo);
    if (existe) throw { status: 409, message: 'El correo ya está registrado' };

    const hash = await bcrypt.hash(password, 10);
    const id = await UsuarioModel.create({ nombre, correo, password: hash, rol });
    return { id, nombre, correo, rol: rol || 'vendedor' };
  },

  /**
   * Autentica un usuario.
   * Retorna { token, usuario }
   */
  login: async ({ correo, password }) => {
    const usuario = await UsuarioModel.findByCorreo(correo);
    if (!usuario) throw { status: 401, message: 'Credenciales inválidas' };

    const match = await bcrypt.compare(password, usuario.password);
    if (!match) throw { status: 401, message: 'Credenciales inválidas' };

    const payload = { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });

    return {
      token,
      usuario: payload,
    };
  },
};

module.exports = AuthService;