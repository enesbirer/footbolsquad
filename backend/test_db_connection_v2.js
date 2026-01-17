const mysql = require('mysql2/promise');

async function testConnection() {
  const configs = [
    { label: 'IPv4 Loopback', host: '127.0.0.1', user: 'root', password: '', database: 'football_db' },
    { label: 'Localhost', host: 'localhost', user: 'root', password: '', database: 'football_db' },
    { label: 'IPv6 Loopback', host: '::1', user: 'root', password: '', database: 'football_db' },
  ];

  console.log("Starting detailed connection tests...\n");

  for (const config of configs) {
    console.log(`Testing [${config.label}]: ${config.user}@${config.host}:${3306}`);
    try {
      const conn = await mysql.createConnection({
        host: config.host,
        user: config.user,
        password: config.password,
        database: config.database,
        connectTimeout: 5000
      });
      console.log("✅ SUCCESS! Connected.");
      await conn.end();
      return;
    } catch (err) {
      console.log(`❌ FAILED: Code=${err.code}, Message=${err.message}, Errno=${err.errno}`);
      if (err.cause) console.log('Cause:', err.cause);
    }
    console.log("-------------------");
  }
}

testConnection();
