const ProductoModel  = require('../models/producto.model');
const InventarioModel = require('../models/inventario.model');

const ProductosService = {
  listar: () => ProductoModel.findAll(),

  buscar: (q) => ProductoModel.search(q),

  obtener: async (id) => {
    const p = await ProductoModel.findById(id);
    if (!p) throw { status: 404, message: 'Producto no encontrado' };
    return p;
  },

  crear: async (data) => {
    const id = await ProductoModel.create(data);
    // Crear registro de inventario en 0 automáticamente
    await InventarioModel.create(id, data.stock_inicial || 0, data.stock_minimo || 5);
    return ProductoModel.findById(id);
  },

  actualizar: async (id, data) => {
    await ProductosService.obtener(id); // valida existencia
    const affected = await ProductoModel.update(id, data);
    if (!affected) throw { status: 400, message: 'No se pudo actualizar el producto' };
    return ProductoModel.findById(id);
  },

  eliminar: async (id) => {
    await ProductosService.obtener(id);
    await ProductoModel.delete(id);
    return { message: 'Producto eliminado correctamente' };
  },
};

module.exports = ProductosService;