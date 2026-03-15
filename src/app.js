const express = require('express');
const cors    = require('cors');

const authRoutes       = require('./routes/auth.routes');
const productosRoutes  = require('./routes/productos.routes');
const inventarioRoutes = require('./routes/inventario.routes');
const ventasRoutes     = require('./routes/ventas.routes');

const app = express();

// ── Middlewares globales ─────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Rutas ────────────────────────────────────────────────────
app.use('/api/auth',       authRoutes);
app.use('/api/productos',  productosRoutes);
app.use('/api/inventario', inventarioRoutes);
app.use('/api/ventas',     ventasRoutes);

// ── Ruta raíz (health check) ─────────────────────────────────
app.get('/', (_req, res) => {
  res.json({ ok: true, message: 'Rapitiendas API v1.0' });
});

// ── Manejo de rutas no encontradas ───────────────────────────
app.use((_req, res) => {
  res.status(404).json({ ok: false, message: 'Ruta no encontrada' });
});

// ── Manejo global de errores ─────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[ERROR]', err.message);
  res.status(err.status || 500).json({
    ok:      false,
    message: err.message || 'Error interno del servidor',
  });
});

module.exports = app;