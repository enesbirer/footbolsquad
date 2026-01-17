const mysql = require('mysql2/promise');
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'football_db'
};

async function seedUsers() {
  const filePath = path.join(__dirname, '..', 'data', 'users.json');
  const raw = fs.readFileSync(filePath, 'utf8');
  const users = JSON.parse(raw);

  console.log('Starting users seeding from backend/data/users.json');
  console.log(`Total users in JSON: ${users.length}`);

  let conn;
  try {
    conn = await mysql.createConnection(dbConfig);
    console.log('Connected to MySQL:', `${dbConfig.host}:${dbConfig.port}/${dbConfig.database}`);

    let inserted = 0;
    let updated = 0;

    for (const u of users) {
      const id = u.id ? Number(u.id) : null;
      const name = u.name;
      const manager = u.manager_name;
      const teamPref = u.team_preference;
      const color = u.theme_color || '#3b82f6';

      if (!name || !manager || !teamPref) continue;

      if (id) {
        const [rows] = await conn.query('SELECT id FROM users WHERE id = ?', [id]);
        if (rows.length > 0) {
          await conn.query(
            `UPDATE users
             SET name = ?, manager_name = ?, team_preference = ?, theme_color = ?
             WHERE id = ?`,
            [name, manager, teamPref, color, id]
          );
          updated++;
          continue;
        }
      }

      const [rowsByName] = await conn.query(
        'SELECT id FROM users WHERE name = ? AND manager_name = ?',
        [name, manager]
      );

      if (rowsByName.length > 0) {
        const existingId = rowsByName[0].id;
        await conn.query(
          `UPDATE users
           SET team_preference = ?, theme_color = ?
           WHERE id = ?`,
          [teamPref, color, existingId]
        );
        updated++;
      } else {
        await conn.query(
          `INSERT INTO users (name, manager_name, team_preference, theme_color, created_at)
           VALUES (?, ?, ?, ?, NOW())`,
          [name, manager, teamPref, color]
        );
        inserted++;
      }
    }

    console.log(`Users seeding finished. Inserted: ${inserted}, Updated: ${updated}`);
  } catch (err) {
    console.error('Users seeding failed:', err);
  } finally {
    if (conn) {
      await conn.end();
    }
  }
}

seedUsers();

