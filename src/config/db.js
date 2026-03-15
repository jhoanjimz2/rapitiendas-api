const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host:              process.env.DB_HOST     || 'localhost',
  port:              process.env.DB_PORT     || 3306,
  user:              process.env.DB_USER     || 'root',
  password:          process.env.DB_PASSWORD || '',
  database:          process.env.DB_NAME     || 'rapitiendas',
  waitForConnections: true,
  connectionLimit:   10,
  queueLimit:        0,
  timezone:          'local',
});

// Verificar conexión al iniciar
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log('✅  Conexión a MySQL establecida');
    conn.release();
  } catch (err) {
    console.error('❌  Error al conectar con MySQL:', err.message);
    process.exit(1);
  }
})();

module.exports = pool;