const db             = require('../config/db');
const VentaModel     = require('../models/venta.model');
const InventarioModel = require('../models/inventario.model');
const ProductoModel  = require('../models/producto.model');

const VentasService = {
  listar: (limit) => VentaModel.findAll(limit),

  obtener: async (id) => {
    const v = await VentaModel.findById(id);
    if (!v) throw { status: 404, message: 'Venta no encontrada' };
    return v;
  },

  resumenHoy: () => VentaModel.resumenHoy(),

  porRango: (desde, hasta) => VentaModel.findByRango(desde, hasta),

  /**
   * Registrar una venta completa con transacción:
   * 1. Verificar stock
   * 2. Crear cabecera de venta
   * 3. Insertar detalles
   * 4. Decrementar inventario
   */
  registrar: async ({ usuario_id, items, metodo_pago, observaciones }) => {
    if (!items || items.length === 0) {
      throw { status: 400, message: 'La venta debe tener al menos un producto' };
    }

    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();

      let total = 0;
      const itemsCompletos = [];

      for (const item of items) {
        // Obtener precio actual del producto
        const prod = await ProductoModel.findById(item.producto_id);
        if (!prod) throw { status: 404, message: `Producto ${item.producto_id} no encontrado` };

        const precio_unitario = item.precio_unitario ?? prod.precio;
        const subtotal = precio_unitario * item.cantidad;
        total += subtotal;

        itemsCompletos.push({ ...item, precio_unitario, subtotal });
      }

      // Crear venta
      const venta_id = await VentaModel.create({ usuario_id, total, metodo_pago, observaciones }, conn);

      // Insertar detalle
      await VentaModel.createDetalle(venta_id, itemsCompletos, conn);

      // Decrementar stock
      for (const item of itemsCompletos) {
        const ok = await InventarioModel.decrementarStock(item.producto_id, item.cantidad, conn);
        if (!ok) {
          throw { status: 400, message: `Stock insuficiente para el producto ${item.producto_id}` };
        }
      }

      await conn.commit();
      conn.release();

      return VentaModel.findById(venta_id);
    } catch (err) {
      await conn.rollback();
      conn.release();
      throw err;
    }
  },
};

module.exports = VentasService;