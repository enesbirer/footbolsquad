const mysql = require('mysql2/promise');
require('dotenv').config({ path: '../.env' }); // Adjust path if needed
const { mockTeams, getSquadByTeamId } = require('../utils/mockDataHelper');

// Database configuration
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'football_db',
    multipleStatements: true
};

async function seedDatabase() {
    console.log('Starting database seeding for 8 favorite teams...');
    let connection;

    try {
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected to database.');

        // 1. Disable Foreign Key Checks temporarily
        await connection.query('SET FOREIGN_KEY_CHECKS = 0');

        // 2. Clear existing data (Optional - handle with care in production)
        // We will clear relevant tables to ensure clean slate for these teams
        console.log('Clearing existing squad and team data...');
        await connection.query('TRUNCATE TABLE squad');
        // We might not want to truncate players if they are used elsewhere, but for this requirement:
        // "hepsinin ayrı ayrı veri tabanında depola" - implies we should store these players.
        // Let's assume we are appending or updating.
        
        // 2. Ensure Table Schema has all necessary columns
            console.log('Updating table schema to support detailed team data...');
            
            // List of columns to check/add
            const columnsToAdd = [
                "ADD COLUMN IF NOT EXISTS manager VARCHAR(255)",
                "ADD COLUMN IF NOT EXISTS built_year INT",
                "ADD COLUMN IF NOT EXISTS surface VARCHAR(255)",
                "ADD COLUMN IF NOT EXISTS dimensions VARCHAR(255)",
                "ADD COLUMN IF NOT EXISTS vip_suites INT",
                "ADD COLUMN IF NOT EXISTS parking VARCHAR(255)",
                "ADD COLUMN IF NOT EXISTS lighting VARCHAR(255)",
                "ADD COLUMN IF NOT EXISTS main_sponsor VARCHAR(255)",
                "ADD COLUMN IF NOT EXISTS kit_sponsor VARCHAR(255)",
                "ADD COLUMN IF NOT EXISTS broadcast_income DECIMAL(15,2)",
                "ADD COLUMN IF NOT EXISTS matchday_income DECIMAL(15,2)",
                "ADD COLUMN IF NOT EXISTS merch_income DECIMAL(15,2)",
                "ADD COLUMN IF NOT EXISTS debt DECIMAL(15,2)",
                "ADD COLUMN IF NOT EXISTS foreigners INT",
                "ADD COLUMN IF NOT EXISTS national_players INT",
                "ADD COLUMN IF NOT EXISTS academy INT",
                "ADD COLUMN IF NOT EXISTS avg_contract VARCHAR(255)",
                "ADD COLUMN IF NOT EXISTS injured INT",
                "ADD COLUMN IF NOT EXISTS suspended INT"
            ];

            for (const colSql of columnsToAdd) {
                try {
                    await connection.query(`ALTER TABLE teams ${colSql}`);
                } catch (err) {
                    // Ignore error if column exists (though IF NOT EXISTS should handle it on newer MySQL/MariaDB)
                    // console.log(`Note: Could not execute ${colSql}: ${err.message}`);
                }
            }

            // 3. Insert Teams
            console.log('Inserting/Updating Teams with detailed data...');
            for (const team of mockTeams) {
              // Check if team exists
              const [rows] = await connection.query('SELECT id FROM teams WHERE id = ?', [team.id]);
              
              const fields = [
                  team.team_name,
                  team.manager || 'N/A',
                  team.stadium_name || 'Generic Stadium',
                  team.stadium_capacity || 30000,
                  team.stadium_fill_rate || 75,
                  team.total_team_value || 50000000,
                  team.total_salary || team.total_salary_expense || 10000000,
                  team.budget || 20000000,
                  team.debt || 0,
                  team.built_year || 2000,
                  team.surface || 'Grass',
                  team.dimensions || '105x68',
                  team.vip_suites || 0,
                  team.parking || 'N/A',
                  team.lighting || 'Standard',
                  team.main_sponsor || 'N/A',
                  team.kit_sponsor || 'N/A',
                  team.broadcast_income || 0,
                  team.matchday_income || 0,
                  team.merch_income || 0,
                  team.foreigners || 0,
                  team.national_players || 0,
                  team.academy || 0,
                  team.avg_contract || '2 Years',
                  team.injured || 0,
                  team.suspended || 0,
                  team.id // for WHERE clause or INSERT
              ];

              if (rows.length === 0) {
                // Insert new team
                // We need to match the VALUES placeholders to the fields array (minus the last ID if we used it in WHERE, but here we insert ID too)
                // Actually, let's restructure to be explicit
                await connection.query(`
                  INSERT INTO teams (
                    team_name, manager, stadium_name, stadium_capacity, stadium_fill_rate, 
                    total_team_value, total_salary_expense, budget, debt,
                    built_year, surface, dimensions, vip_suites, parking, lighting,
                    main_sponsor, kit_sponsor, broadcast_income, matchday_income, merch_income,
                    foreigners, national_players, academy, avg_contract, injured, suspended,
                    id
                  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `, fields);
              } else {
                // Update existing team
                await connection.query(`
                  UPDATE teams SET 
                    team_name = ?, manager = ?, stadium_name = ?, stadium_capacity = ?, stadium_fill_rate = ?, 
                    total_team_value = ?, total_salary_expense = ?, budget = ?, debt = ?,
                    built_year = ?, surface = ?, dimensions = ?, vip_suites = ?, parking = ?, lighting = ?,
                    main_sponsor = ?, kit_sponsor = ?, broadcast_income = ?, matchday_income = ?, merch_income = ?,
                    foreigners = ?, national_players = ?, academy = ?, avg_contract = ?, injured = ?, suspended = ?
                  WHERE id = ?
                `, fields);
              }
            }

        // 4. Insert Players and Squads
        console.log('Inserting Players and Squad Assignments...');

        for (const team of mockTeams) {
            const squadData = getSquadByTeamId(team.id) || [];
            const allPlayers = squadData;

            for (const player of allPlayers) {
                // Check if player exists by name (simple check)
                const [existingPlayers] = await connection.query('SELECT id FROM players WHERE name = ?', [player.name]);
                
                let currentPlayerId;

                if (existingPlayers.length > 0) {
                    currentPlayerId = existingPlayers[0].id;
                    // Update player team info
                    await connection.query('UPDATE players SET team_id = ?, position = ?, rating = ?, salary = ? WHERE id = ?', 
                        [team.id, player.position, player.rating, player.salary || 1000000, currentPlayerId]);
                } else {
                    // Create new player
                    // Since mock IDs are strings '1-1', we rely on auto-increment or our counter if we force ID
                    // Let's use auto-increment by omitting ID
                    const [result] = await connection.query(`
                        INSERT INTO players (name, age, position, rating, salary, team_id, injury_count, missed_matches)
                        VALUES (?, ?, ?, ?, ?, ?, 0, 0)
                    `, [
                        player.name, 
                        player.age || 25, 
                        player.position, 
                        player.rating, 
                        player.salary || 1000000, 
                        team.id
                    ]);
                    currentPlayerId = result.insertId;
                }

                // Add to Squad Table
                const role = player.role || 'substitute';

                // Insert into squad
                await connection.query(`
                    INSERT INTO squad (team_id, player_id, role, match_fitness)
                    VALUES (?, ?, ?, ?)
                `, [team.id, currentPlayerId, role, 100.0]);
            }
            console.log(`Processed squad for ${team.team_name}`);
        }

        // 5. Re-enable Foreign Key Checks
        await connection.query('SET FOREIGN_KEY_CHECKS = 1');

        console.log('✅ Database seeding completed successfully!');

    } catch (error) {
        console.error('❌ Seeding failed:', error);
    } finally {
        if (connection) {
            await connection.end();
            console.log('Connection closed.');
        }
    }
}

seedDatabase();
