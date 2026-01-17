const mysql = require('mysql2/promise');
const path = require('path');

require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const { players, metrics, player_stats } = require('../mock/mockData');

const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'football_db',
  multipleStatements: true
};

async function seedPlayers() {
  console.log('Starting player seeding from backend/mock/mockData.js');
  console.log(`Total players in JSON: ${players.length}`);

  let conn;
  try {
    conn = await mysql.createConnection(dbConfig);
    console.log('Connected to MySQL:', `${dbConfig.host}:${dbConfig.port}/${dbConfig.database}`);

    let inserted = 0;
    let updated = 0;

    for (const p of players) {
      const id = Number(p.id);
      const name = p.name;
      const age = p.age || 25;
      const position = p.position;
      const rating = p.rating || 0;
      const salary = p.salary || 0;

      if (!name || !position) {
        console.warn('Skipping player with missing name/position:', p);
        continue;
      }

      const [rows] = await conn.query('SELECT id FROM players WHERE id = ? OR name = ?', [id, name]);

      if (rows.length > 0) {
        const existingId = rows[0].id;
        await conn.query(
          `UPDATE players
           SET name = ?, age = ?, position = ?, rating = ?, salary = ?
           WHERE id = ?`,
          [name, age, position, rating, salary, existingId]
        );
        updated++;
      } else {
        await conn.query(
          `INSERT INTO players (id, name, age, position, rating, salary, injury_count, missed_matches)
           VALUES (?, ?, ?, ?, ?, ?, 0, 0)`,
          [id, name, age, position, rating, salary]
        );
        inserted++;
      }
    }

    console.log(`Players seeding finished. Inserted: ${inserted}, Updated: ${updated}`);

    console.log('Seeding metrics for players...');
    let metricsInserted = 0;
    let metricsUpdated = 0;

    for (const m of metrics) {
      const playerId = Number(m.player_id);
      if (!playerId) continue;

      const consistency = m.consistency_score || 0;
      const injuryRisk = m.injury_risk || 0;
      const contribution = m.contribution_score || 0;
      const marketValue = m.market_value || 0;

      const [rowsMetrics] = await conn.query('SELECT id FROM metrics WHERE player_id = ?', [playerId]);

      if (rowsMetrics.length > 0) {
        await conn.query(
          `UPDATE metrics
           SET consistency_score = ?, injury_risk = ?, contribution_score = ?, market_value = ?
           WHERE player_id = ?`,
          [consistency, injuryRisk, contribution, marketValue, playerId]
        );
        metricsUpdated++;
      } else {
        await conn.query(
          `INSERT INTO metrics (player_id, consistency_score, injury_risk, contribution_score, market_value)
           VALUES (?, ?, ?, ?, ?)`,
          [playerId, consistency, injuryRisk, contribution, marketValue]
        );
        metricsInserted++;
      }
    }

    console.log(`Metrics seeding finished. Inserted: ${metricsInserted}, Updated: ${metricsUpdated}`);

    console.log('Seeding player_stats for players...');
    let statsInserted = 0;
    let statsUpdated = 0;

    for (const s of player_stats) {
      const playerId = Number(s.player_id);
      const season = s.season;
      if (!playerId || !season) continue;

      const matches = s.matches_played || 0;
      const goals = s.goals || 0;
      const assists = s.assists || 0;
      const avgRating = s.avg_rating || 0;

      const [rowsStats] = await conn.query('SELECT id FROM player_stats WHERE player_id = ? AND season = ?', [playerId, season]);

      if (rowsStats.length > 0) {
        const existingId = rowsStats[0].id;
        await conn.query(
          `UPDATE player_stats
           SET matches_played = ?, goals = ?, assists = ?, avg_rating = ?
           WHERE id = ?`,
          [matches, goals, assists, avgRating, existingId]
        );
        statsUpdated++;
      } else {
        await conn.query(
          `INSERT INTO player_stats (player_id, season, matches_played, goals, assists, avg_rating)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [playerId, season, matches, goals, assists, avgRating]
        );
        statsInserted++;
      }
    }

    console.log(`Player_stats seeding finished. Inserted: ${statsInserted}, Updated: ${statsUpdated}`);
  } catch (err) {
    console.error('Player seeding failed:', err);
  } finally {
    if (conn) {
      await conn.end();
    }
  }
}

seedPlayers();
