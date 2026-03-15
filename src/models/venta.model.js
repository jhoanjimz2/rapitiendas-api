const db = require('../config/db');

const VentaModel = {
  // Listar ventas con usuario
  findAll: async (limit = 50) => {
    const [rows] = await db.query(`
      SELECT v.*, u.nombre AS vendedor
      FROM ventas v
      INNER JOIN usuarios u ON u.id = v.usuario_id
      ORDER BY v.created_at DESC
      LIMIT ?
    `, [limit]);
    return rows;
  },

  // Buscar venta por ID con detalle
  findById: async (id) => {
    const [[venta]] = await db.query(`
      SELECT v.*, u.nombre AS vendedor
      FROM ventas v
      INNER JOIN usuarios u ON u.id = v.usuario_id
      WHERE v.id = ? LIMIT 1
    `, [id]);

    if (!venta) return null;

    const [detalle] = await db.query(`
      SELECT dv.*, p.nombre AS producto
      FROM detalle_ventas dv
      INNER JOIN productos p ON p.id = dv.producto_id
      WHERE dv.venta_id = ?
    `, [id]);

    venta.detalle = detalle;
    return venta;
  },

  // Crear venta (dentro de una transacción)
  create: async ({ usuario_id, total, metodo_pago, observaciones }, conn) => {
    const [result] = await conn.query(
      'INSERT INTO ventas (usuario_id, total, metodo_pago, observaciones) VALUES (?, ?, ?, ?)',
      [usuario_id, total, metodo_pago || 'efectivo', observaciones || null]
    );
    return result.insertId;
  },

  // Insertar ítems del detalle (dentro de una transacción)
  createDetalle: async (venta_id, items, conn) => {
    const values = items.map(i => [venta_id, i.producto_id, i.cantidad, i.precio_unitario, i.subtotal]);
    await conn.query(
      'INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario, subtotal) VALUES ?',
      [values]
    );
  },

  // Resumen de ventas del día
  resumenHoy: async () => {
    const [rows] = await db.query(`
      SELECT
        COUNT(*) AS total_ventas,
        COALESCE(SUM(total), 0) AS ingresos
      FROM ventas
      WHERE DATE(created_at) = CURDATE() AND estado = 'completada'
    `);
    return rows[0];
  },

  // Ventas por rango de fechas
  findByRango: async (desde, hasta) => {
    const [rows] = await db.query(`
      SELECT v.*, u.nombre AS vendedor
      FROM ventas v
      INNER JOIN usuarios u ON u.id = v.usuario_id
      WHERE DATE(v.created_at) BETWEEN ? AND ?
      ORDER BY v.created_at DESC
    `, [desde, hasta]);
    return rows;
  },
};

module.exports = VentaModel;