const InventarioModel = require('../models/inventario.model');
const ProductoModel   = require('../models/producto.model');

const InventarioService = {
  listar: () => InventarioModel.findAll(),

  stockBajo: () => InventarioModel.findStockBajo(),

  obtenerPorProducto: async (producto_id) => {
    const inv = await InventarioModel.findByProductoId(producto_id);
    if (!inv) throw { status: 404, message: 'Registro de inventario no encontrado' };
    return inv;
  },

  actualizar: async (producto_id, { stock, stock_minimo }) => {
    // Verificar que el producto exista
    const prod = await ProductoModel.findById(producto_id);
    if (!prod) throw { status: 404, message: 'Producto no encontrado' };

    let inv = await InventarioModel.findByProductoId(producto_id);
    if (!inv) {
      // Crear si no existe
      await InventarioModel.create(producto_id, stock, stock_minimo ?? 5);
    } else {
      await InventarioModel.updateStock(
        producto_id,
        stock  ?? inv.stock,
        stock_minimo ?? inv.stock_minimo
      );
    }
    return InventarioModel.findByProductoId(producto_id);
  },
};

module.exports = InventarioService;