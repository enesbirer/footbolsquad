
const knex = require('../config/knex');

async function seedFixtures(req, res, next) {
  try {
    console.log('Starting internal seeding...');

    // 1. Schema Updates
    const hasWeek = await knex.schema.hasColumn('fixtures', 'week');
    if (!hasWeek) {
      await knex.schema.alterTable('fixtures', (table) => {
        table.integer('week').notNullable().defaultTo(0);
      });
    }
    const hasStadium = await knex.schema.hasColumn('fixtures', 'stadium');
    if (!hasStadium) {
      await knex.schema.alterTable('fixtures', (table) => {
        table.string('stadium', 120);
      });
    }

    // Check for match_lineups table
    const hasLineups = await knex.schema.hasTable('match_lineups');
    if (!hasLineups) {
      await knex.schema.createTable('match_lineups', (table) => {
        table.increments('id').primary();
        table.integer('match_id').unsigned().notNullable(); // References matches.id (but matches depends on fixture) - Actually let's link to fixture or match? Match is better.
        // Wait, matches table has fixture_id.
        table.integer('player_id').unsigned().notNullable();
        table.boolean('is_starter').defaultTo(false);
        table.float('rating').defaultTo(6.0);
        table.integer('minutes').defaultTo(90);
        table.integer('goals').defaultTo(0);
        table.integer('assists').defaultTo(0);
        
        // No foreign keys for simplicity to avoid constraint errors during dev
      });
    }

    // 2. Clear Data
    await knex('match_lineups').del();
    await knex('matches').del();
    await knex('fixtures').del();

    // 3. Seed Fixtures (38 Weeks)
    const teamId = 1;
    const opponents = [
      'Galatasaray', 'Fenerbahçe', 'Beşiktaş', 'Trabzonspor', 
      'Adana Demirspor', 'Başakşehir', 'Konyaspor', 'Kayserispor', 
      'Antalyaspor', 'Kasımpaşa', 'Alanyaspor', 'Sivasspor', 
      'Gaziantep FK', 'Ankaragücü', 'İstanbulspor', 'Hatayspor',
      'Rizespor', 'Samsunspor', 'Pendikspor'
    ]; 
    // 19 opponents * 2 = 38 weeks

    const fixtures = [];
    const startDate = new Date('2024-08-11'); 
    const currentWeek = 7; // We are at week 7

    for (let i = 0; i < 38; i++) {
      const week = i + 1;
      // Opponent logic: first 19 unique, next 19 same order reversed or same? Let's just loop.
      const opponent = opponents[i % opponents.length];
      const isHome = i % 2 === 0; 
      
      const matchDate = new Date(startDate);
      matchDate.setDate(startDate.getDate() + (i * 7));

      let status = 'upcoming';
      let result = null;

      if (week < currentWeek) {
        status = 'played';
        const r = Math.random();
        result = r > 0.4 ? 'win' : r > 0.2 ? 'draw' : 'loss'; // Slightly biased to win
      }

      fixtures.push({
        team_id: teamId,
        opponent: opponent,
        match_date: matchDate,
        home_or_away: isHome ? 'home' : 'away',
        status: status,
        result: result,
        week: week,
        stadium: isHome ? 'SFS Arena' : `${opponent} Stadyumu`
      });
    }

    // Insert fixtures
    // We need IDs for matches, so we insert and then select back or insert one by one? 
    // Knex insert returns IDs.
    // Batch insert might not return all IDs in MySQL reliably depending on version.
    // Let's insert one by one or fetch after.
    await knex('fixtures').insert(fixtures);
    
    // Fetch them back to get IDs
    const allFixtures = await knex('fixtures').where({ team_id: teamId }).orderBy('week', 'asc');

    // 4. Seed Matches & Lineups for played games
    const matchData = [];
    const lineupData = [];

    // Get some players for lineups
    const players = await knex('players').where({ team_id: teamId }).limit(20);

    for (const f of allFixtures) {
      if (f.status !== 'played') continue;

      const goalsFor = f.result === 'win' ? Math.floor(Math.random() * 3) + 1 : f.result === 'draw' ? 1 : 0;
      const goalsAgainst = f.result === 'loss' ? Math.floor(Math.random() * 3) + 1 : f.result === 'draw' ? 1 : (goalsFor > 0 ? 0 : 0);
      const finalGF = f.result === 'draw' ? goalsAgainst : goalsFor;

      // Insert Match
      const [matchId] = await knex('matches').insert({
        fixture_id: f.id,
        goals_for: finalGF,
        goals_against: goalsAgainst,
        points: f.result === 'win' ? 3 : f.result === 'draw' ? 1 : 0,
        possession: 40 + Math.random() * 20,
        shots: 5 + Math.floor(Math.random() * 10),
        shots_on_target: 2 + Math.floor(Math.random() * 5),
        yellow_cards: Math.floor(Math.random() * 4),
        red_cards: Math.random() > 0.9 ? 1 : 0,
        pass_accuracy: 70 + Math.random() * 20
      });

      // Insert Lineups (11 Starters, 3 Subs)
      if (players.length > 0) {
        // Shuffle players
        const shuffled = [...players].sort(() => 0.5 - Math.random());
        const starters = shuffled.slice(0, 11);
        const subs = shuffled.slice(11, 14);

        starters.forEach(p => {
          lineupData.push({
            match_id: matchId,
            player_id: p.id,
            is_starter: true,
            rating: (6 + Math.random() * 3).toFixed(1),
            minutes: 90,
            goals: 0, 
            assists: 0
          });
        });

        subs.forEach(p => {
          lineupData.push({
            match_id: matchId,
            player_id: p.id,
            is_starter: false,
            rating: (5 + Math.random() * 2).toFixed(1),
            minutes: Math.floor(Math.random() * 30),
            goals: 0,
            assists: 0
          });
        });
      }
    }

    if (lineupData.length > 0) {
      // Split into chunks to avoid packet size limit
      const chunkSize = 50;
      for (let i = 0; i < lineupData.length; i += chunkSize) {
        await knex('match_lineups').insert(lineupData.slice(i, i + chunkSize));
      }
    }

    res.json({ success: true, message: 'Database seeded successfully with 38 weeks.' });

  } catch (error) {
    console.error('Seeding error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { seedFixtures };
