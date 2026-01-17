const knexLib = require('knex');
const dotenv = require('dotenv');
dotenv.config();

const knex = knexLib({
  client: 'mysql2',
  connection: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  },
  pool: { min: 2, max: 20 },
  acquireConnectionTimeout: 60000,
});

module.exports = knex;
