// MySQL bağlantı havuzu (mysql2/promise)
const mysql = require('mysql2/promise');
require('dotenv').config();

// Force 127.0.0.1 if localhost causes issues
const host = process.env.DB_HOST === 'localhost' ? '127.0.0.1' : (process.env.DB_HOST || '127.0.0.1');
const port = Number(process.env.DB_PORT || 3306);
const user = process.env.DB_USER || 'root';
const password = process.env.DB_PASSWORD || '';
const database = process.env.DB_NAME || 'football_db';

console.log(`[DB Config] Connecting to ${user}@${host}:${port}/${database}`);

const pool = mysql.createPool({
  host,
  port,
  user,
  password,
  database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Test connection immediately
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log("✅ DB_CONNECTION_TEST: SUCCESS");
    conn.release();
  } catch (err) {
    console.error(`❌ DB_CONNECTION_TEST: FAILED (${err.code}) - ${err.message}`);
  }
})();

module.exports = pool;
