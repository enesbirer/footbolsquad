const http = require('http');

function test(path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: 'GET'
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        console.log(`[${path}] Status: ${res.statusCode}`);
        console.log(`[${path}] Body: ${data.substring(0, 100)}...`);
        resolve();
      });
    });

    req.on('error', (e) => {
      console.error(`[${path}] Error: ${e.message}`);
      resolve();
    });

    req.end();
  });
}

async function run() {
  console.log("Testing backend...");
  await test('/api/health');
  await test('/api/squad/summary/1');
  await test('/api/players');
  await test('/pages/dashboard.html');
  await test('/pages/team.html');
}

run();
