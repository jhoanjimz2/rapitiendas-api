const db = require('../config/db');

const UsuarioModel = {
  // Buscar por correo (para login)
  findByCorreo: async (correo) => {
    const [rows] = await db.query(
      'SELECT * FROM usuarios WHERE correo = ? AND activo = 1 LIMIT 1',
      [correo]
    );
    return rows[0] || null;
  },

  // Buscar por ID
  findById: async (id) => {
    const [rows] = await db.query(
      'SELECT id, nombre, correo, rol, activo, created_at FROM usuarios WHERE id = ? LIMIT 1',
      [id]
    );
    return rows[0] || null;
  },

  // Crear usuario
  create: async ({ nombre, correo, password, rol = 'vendedor' }) => {
    const [result] = await db.query(
      'INSERT INTO usuarios (nombre, correo, password, rol) VALUES (?, ?, ?, ?)',
      [nombre, correo, password, rol]
    );
    return result.insertId;
  },

  // Listar todos
  findAll: async () => {
    const [rows] = await db.query(
      'SELECT id, nombre, correo, rol, activo, created_at FROM usuarios ORDER BY created_at DESC'
    );
    return rows;
  },
};

module.exports = UsuarioModel;