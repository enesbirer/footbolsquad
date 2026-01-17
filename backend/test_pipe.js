const mysql = require('mysql2/promise');

async function testConnection() {
  const configs = [
    { label: 'Named Pipe (MySQL)', socketPath: '\\\\.\\pipe\\MySQL', user: 'root', password: '', database: 'football_db' },
    { label: 'Named Pipe (mysql)', socketPath: '\\\\.\\pipe\\mysql', user: 'root', password: '', database: 'football_db' },
  ];

  console.log("Starting named pipe connection tests...\n");

  for (const config of configs) {
    console.log(`Testing [${config.label}]: ${config.user}@${config.socketPath}`);
    try {
      const conn = await mysql.createConnection({
        socketPath: config.socketPath,
        user: config.user,
        password: config.password,
        database: config.database
      });
      console.log("✅ SUCCESS! Connected.");
      await conn.end();
      return;
    } catch (err) {
      console.log(`❌ FAILED: ${err.message}`);
    }
    console.log("-------------------");
  }
}

testConnection();
