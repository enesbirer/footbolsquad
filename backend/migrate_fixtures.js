
const knex = require('./config/knex');

async function migrate() {
  console.log('Starting migration...');

  try {
    // 1. Add columns if not exist
    const hasWeek = await knex.schema.hasColumn('fixtures', 'week');
    if (!hasWeek) {
      await knex.schema.alterTable('fixtures', (table) => {
        table.integer('week').notNullable().defaultTo(0);
      });
      console.log('Added "week" column to fixtures.');
    }

    const hasStadium = await knex.schema.hasColumn('fixtures', 'stadium');
    if (!hasStadium) {
      await knex.schema.alterTable('fixtures', (table) => {
        table.string('stadium', 120);
      });
      console.log('Added "stadium" column to fixtures.');
    }

    // 2. Clear existing fixtures to re-seed properly
    await knex('matches').del(); // cascade should handle this but let's be safe
    await knex('fixtures').del();
    console.log('Cleared existing fixtures.');

    // 3. Seed 38 weeks
    const teamId = 1; // Our team
    const opponents = [
      'Galatasaray', 'Fenerbahçe', 'Beşiktaş', 'Trabzonspor', 
      'Adana Demirspor', 'Başakşehir', 'Konyaspor', 'Kayserispor', 
      'Antalyaspor', 'Kasımpaşa', 'Alanyaspor', 'Sivasspor', 
      'Gaziantep FK', 'Ankaragücü', 'İstanbulspor', 'Hatayspor',
      'Rizespor', 'Samsunspor', 'Pendikspor'
    ]; // 19 opponents for 20 teams league (2 rounds)

    const fixtures = [];
    const startDate = new Date('2024-08-11'); // Season start

    for (let i = 0; i < 38; i++) {
      const week = i + 1;
      const opponent = opponents[i % opponents.length];
      const isHome = i % 2 === 0; // Alternate home/away
      
      const matchDate = new Date(startDate);
      matchDate.setDate(startDate.getDate() + (i * 7));

      let status = 'upcoming';
      let result = null;

      // We are at week 7. So weeks 1-6 are played.
      if (week < 7) {
        status = 'played';
        // Random result
        const r = Math.random();
        result = r > 0.5 ? 'win' : r > 0.2 ? 'draw' : 'loss';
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

    await knex('fixtures').insert(fixtures);
    console.log('Inserted 38 fixtures.');

    // 4. Seed matches for played fixtures
    const playedFixtures = await knex('fixtures').where('status', 'played');
    const matchData = [];

    for (const f of playedFixtures) {
      const goalsFor = f.result === 'win' ? Math.floor(Math.random() * 3) + 1 : f.result === 'draw' ? 1 : 0;
      const goalsAgainst = f.result === 'loss' ? Math.floor(Math.random() * 3) + 1 : f.result === 'draw' ? 1 : (goalsFor > 0 ? 0 : 0);
      
      // Fix draw logic
      const finalGF = f.result === 'draw' ? goalsAgainst : goalsFor;
      
      matchData.push({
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
    }

    if (matchData.length > 0) {
      await knex('matches').insert(matchData);
      console.log(`Inserted ${matchData.length} match details.`);
    }

    console.log('Migration completed successfully.');
    process.exit(0);

  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrate();
