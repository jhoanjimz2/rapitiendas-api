const db = require('../config/db');

const ProductoModel = {
  // Listar todos (con categoría)
  findAll: async () => {
    const [rows] = await db.query(`
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      LEFT JOIN categorias c ON c.id = p.categoria_id
      WHERE p.activo = 1
      ORDER BY p.nombre ASC
    `);
    return rows;
  },

  // Buscar por ID
  findById: async (id) => {
    const [rows] = await db.query(`
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      LEFT JOIN categorias c ON c.id = p.categoria_id
      WHERE p.id = ? AND p.activo = 1 LIMIT 1
    `, [id]);
    return rows[0] || null;
  },

  // Crear
  create: async ({ nombre, descripcion, precio, codigo_barras, categoria_id }) => {
    const [result] = await db.query(
      'INSERT INTO productos (nombre, descripcion, precio, codigo_barras, categoria_id) VALUES (?, ?, ?, ?, ?)',
      [nombre, descripcion || null, precio, codigo_barras || null, categoria_id || null]
    );
    return result.insertId;
  },

  // Actualizar
  update: async (id, { nombre, descripcion, precio, codigo_barras, categoria_id }) => {
    const [result] = await db.query(
      `UPDATE productos
       SET nombre = ?, descripcion = ?, precio = ?, codigo_barras = ?, categoria_id = ?
       WHERE id = ? AND activo = 1`,
      [nombre, descripcion || null, precio, codigo_barras || null, categoria_id || null, id]
    );
    return result.affectedRows;
  },

  // Eliminar (soft delete)
  delete: async (id) => {
    const [result] = await db.query(
      'UPDATE productos SET activo = 0 WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  },

  // Buscar por nombre
  search: async (query) => {
    const [rows] = await db.query(`
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      LEFT JOIN categorias c ON c.id = p.categoria_id
      WHERE p.activo = 1 AND (p.nombre LIKE ? OR p.codigo_barras = ?)
      ORDER BY p.nombre ASC
    `, [`%${query}%`, query]);
    return rows;
  },
};

module.exports = ProductoModel;