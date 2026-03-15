-- ============================================================
-- RAPITIENDAS - Script de base de datos
-- Base de datos: rapitiendas
-- ============================================================

CREATE DATABASE IF NOT EXISTS rapitiendas
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE rapitiendas;

-- ------------------------------------------------------------
-- Tabla: usuarios
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS usuarios (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  correo      VARCHAR(150) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,
  rol         ENUM('admin', 'vendedor') NOT NULL DEFAULT 'vendedor',
  activo      TINYINT(1) NOT NULL DEFAULT 1,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- Tabla: categorias
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categorias (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  descripcion TEXT,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- Tabla: productos
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS productos (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  nombre          VARCHAR(150) NOT NULL,
  descripcion     TEXT,
  precio          DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  codigo_barras   VARCHAR(100),
  categoria_id    INT,
  activo          TINYINT(1) NOT NULL DEFAULT 1,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_producto_categoria
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
    ON DELETE SET NULL ON UPDATE CASCADE
);

-- ------------------------------------------------------------
-- Tabla: inventario
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS inventario (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  producto_id     INT NOT NULL UNIQUE,
  stock           INT NOT NULL DEFAULT 0,
  stock_minimo    INT NOT NULL DEFAULT 5,
  ultima_entrada  DATETIME,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_inventario_producto
    FOREIGN KEY (producto_id) REFERENCES productos(id)
    ON DELETE CASCADE ON UPDATE CASCADE
);

-- ------------------------------------------------------------
-- Tabla: ventas
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ventas (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id      INT NOT NULL,
  total           DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  metodo_pago     ENUM('efectivo', 'transferencia', 'otro') NOT NULL DEFAULT 'efectivo',
  estado          ENUM('pendiente', 'completada', 'cancelada') NOT NULL DEFAULT 'completada',
  observaciones   TEXT,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_venta_usuario
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
    ON DELETE RESTRICT ON UPDATE CASCADE
);

-- ------------------------------------------------------------
-- Tabla: detalle_ventas
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS detalle_ventas (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  venta_id        INT NOT NULL,
  producto_id     INT NOT NULL,
  cantidad        INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  subtotal        DECIMAL(10,2) NOT NULL,
  CONSTRAINT fk_detalle_venta
    FOREIGN KEY (venta_id) REFERENCES ventas(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_detalle_producto
    FOREIGN KEY (producto_id) REFERENCES productos(id)
    ON DELETE RESTRICT ON UPDATE CASCADE
);

-- ------------------------------------------------------------
-- Datos iniciales
-- ------------------------------------------------------------

-- Categorías de ejemplo
INSERT INTO categorias (nombre, descripcion) VALUES
  ('Bebidas',     'Gaseosas, jugos, agua y otras bebidas'),
  ('Snacks',      'Papas, galletas, dulces y pasabocas'),
  ('Aseo',        'Productos de limpieza del hogar'),
  ('Lácteos',     'Leche, queso, yogur y derivados'),
  ('Granos',      'Arroz, lentejas, frijoles y otros granos');

-- Usuario administrador por defecto
-- Password: Admin123* (hash bcrypt generado con 10 rounds)
INSERT INTO usuarios (nombre, correo, password, rol) VALUES
  ('Administrador', 'admin@rapitiendas.com',
   '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Productos de ejemplo
INSERT INTO productos (nombre, descripcion, precio, categoria_id) VALUES
  ('Coca-Cola 350ml',   'Gaseosa de cola en lata',          2500.00, 1),
  ('Agua Cristal 600ml','Agua purificada botella personal',  1200.00, 1),
  ('Papas Margarita',   'Papas fritas clásicas 100g',        2000.00, 2),
  ('Leche Entera 1L',   'Leche entera pasteurizada',         3800.00, 4),
  ('Arroz Diana 500g',  'Arroz blanco de mesa',              2800.00, 5);

-- Inventario inicial
INSERT INTO inventario (producto_id, stock, stock_minimo, ultima_entrada) VALUES
  (1, 50, 10, NOW()),
  (2, 80, 15, NOW()),
  (3, 40, 10, NOW()),
  (4, 30, 8,  NOW()),
  (5, 60, 12, NOW());
