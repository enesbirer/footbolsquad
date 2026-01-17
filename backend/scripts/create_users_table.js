const mysql = require('mysql2/promise');
require('dotenv').config({ path: '../.env' });

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'football_db'
};

async function createTable() {
    console.log('Connecting to database...');
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected.');

        const createQuery = `
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                manager_name VARCHAR(100) NOT NULL,
                team_preference VARCHAR(100) NOT NULL,
                theme_color VARCHAR(20) DEFAULT '#3b82f6',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;

        await connection.query(createQuery);
        console.log('✅ Users table created successfully!');

    } catch (error) {
        console.error('❌ Error creating table:', error);
    } finally {
        if (connection) await connection.end();
    }
}

createTable();
