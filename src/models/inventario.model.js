const db = require('../config/db');

const InventarioModel = {
  // Listar inventario completo con info del producto
  findAll: async () => {
    const [rows] = await db.query(`
      SELECT i.*, p.nombre AS producto, p.precio, p.codigo_barras, c.nombre AS categoria
      FROM inventario i
      INNER JOIN productos p ON p.id = i.producto_id
      LEFT  JOIN categorias c ON c.id = p.categoria_id
      WHERE p.activo = 1
      ORDER BY p.nombre ASC
    `);
    return rows;
  },

  // Buscar por producto_id
  findByProductoId: async (producto_id) => {
    const [rows] = await db.query(
      'SELECT * FROM inventario WHERE producto_id = ? LIMIT 1',
      [producto_id]
    );
    return rows[0] || null;
  },

  // Productos con stock bajo (stock <= stock_minimo)
  findStockBajo: async () => {
    const [rows] = await db.query(`
      SELECT i.*, p.nombre AS producto, p.precio
      FROM inventario i
      INNER JOIN productos p ON p.id = i.producto_id
      WHERE p.activo = 1 AND i.stock <= i.stock_minimo
      ORDER BY i.stock ASC
    `);
    return rows;
  },

  // Actualizar stock (entrada o ajuste)
  updateStock: async (producto_id, stock, stock_minimo) => {
    const [result] = await db.query(
      `UPDATE inventario
       SET stock = ?, stock_minimo = ?, ultima_entrada = NOW()
       WHERE producto_id = ?`,
      [stock, stock_minimo, producto_id]
    );
    return result.affectedRows;
  },

  // Crear registro de inventario para un producto nuevo
  create: async (producto_id, stock = 0, stock_minimo = 5) => {
    const [result] = await db.query(
      'INSERT INTO inventario (producto_id, stock, stock_minimo, ultima_entrada) VALUES (?, ?, ?, NOW())',
      [producto_id, stock, stock_minimo]
    );
    return result.insertId;
  },

  // Decrementar stock al registrar venta
  decrementarStock: async (producto_id, cantidad, conn = db) => {
    const [result] = await conn.query(
      'UPDATE inventario SET stock = stock - ? WHERE producto_id = ? AND stock >= ?',
      [cantidad, producto_id, cantidad]
    );
    return result.affectedRows; // 0 = stock insuficiente
  },
};

module.exports = InventarioModel;