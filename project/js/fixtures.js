(function(){
  let _teamId = 1;
  
  function fmtDate(d) { try { return new Date(d).toLocaleDateString('tr-TR', { day:'numeric', month:'long', weekday:'short' }); } catch { return d; } }

  const TEAM_MAPPING = {
    'Galatasaray': 1,
    'Fenerbahçe': 2,
    'Beşiktaş': 3,
    'Real Madrid': 4,
    'Barcelona': 5,
    'Liverpool': 6,
    'Manchester City': 7, 'Man City': 7,
    'Atletico Madrid': 8, 'Atl. Madrid': 8
  };

  const LEAGUE_OPPONENTS = {
    1: ['Fenerbahçe', 'Beşiktaş', 'Trabzonspor', 'Adana Demirspor', 'Başakşehir', 'Konyaspor', 'Kayserispor', 'Antalyaspor', 'Kasımpaşa', 'Alanyaspor', 'Sivasspor', 'Rizespor', 'Gaziantep FK', 'Ankaragücü', 'Hatayspor', 'Samsunspor', 'Pendikspor', 'İstanbulspor', 'Karagümrük'], // Süper Lig
    2: ['Galatasaray', 'Beşiktaş', 'Trabzonspor', 'Adana Demirspor', 'Başakşehir', 'Konyaspor', 'Kayserispor', 'Antalyaspor', 'Kasımpaşa', 'Alanyaspor', 'Sivasspor', 'Rizespor', 'Gaziantep FK', 'Ankaragücü', 'Hatayspor', 'Samsunspor', 'Pendikspor', 'İstanbulspor', 'Karagümrük'],
    3: ['Galatasaray', 'Fenerbahçe', 'Trabzonspor', 'Adana Demirspor', 'Başakşehir', 'Konyaspor', 'Kayserispor', 'Antalyaspor', 'Kasımpaşa', 'Alanyaspor', 'Sivasspor', 'Rizespor', 'Gaziantep FK', 'Ankaragücü', 'Hatayspor', 'Samsunspor', 'Pendikspor', 'İstanbulspor', 'Karagümrük'],
    4: ['Barcelona', 'Atletico Madrid', 'Sevilla', 'Valencia', 'Athletic Bilbao', 'Real Sociedad', 'Betis', 'Villarreal', 'Girona', 'Celta Vigo', 'Osasuna', 'Getafe', 'Rayo Vallecano', 'Mallorca', 'Alaves', 'Las Palmas', 'Cadiz', 'Granada', 'Almeria'], // La Liga
    5: ['Real Madrid', 'Atletico Madrid', 'Sevilla', 'Valencia', 'Athletic Bilbao', 'Real Sociedad', 'Betis', 'Villarreal', 'Girona', 'Celta Vigo', 'Osasuna', 'Getafe', 'Rayo Vallecano', 'Mallorca', 'Alaves', 'Las Palmas', 'Cadiz', 'Granada', 'Almeria'],
    8: ['Real Madrid', 'Barcelona', 'Sevilla', 'Valencia', 'Athletic Bilbao', 'Real Sociedad', 'Betis', 'Villarreal', 'Girona', 'Celta Vigo', 'Osasuna', 'Getafe', 'Rayo Vallecano', 'Mallorca', 'Alaves', 'Las Palmas', 'Cadiz', 'Granada', 'Almeria'],
    6: ['Man City', 'Arsenal', 'Man Utd', 'Chelsea', 'Tottenham', 'Aston Villa', 'Newcastle', 'West Ham', 'Brighton', 'Wolves', 'Fulham', 'Bournemouth', 'Crystal Palace', 'Brentford', 'Everton', 'Nottm Forest', 'Luton', 'Burnley', 'Sheffield Utd'], // Premier League
    7: ['Liverpool', 'Arsenal', 'Man Utd', 'Chelsea', 'Tottenham', 'Aston Villa', 'Newcastle', 'West Ham', 'Brighton', 'Wolves', 'Fulham', 'Bournemouth', 'Crystal Palace', 'Brentford', 'Everton', 'Nottm Forest', 'Luton', 'Burnley', 'Sheffield Utd']
  };

  async function init(params) {
    let teamId = params?.id;
    
    // Robust User Preference Detection
    if (!teamId && window.App.currentUser && window.App.currentUser.team_preference) {
        const pref = window.App.currentUser.team_preference.trim();
        // Case-insensitive lookup
        const key = Object.keys(TEAM_MAPPING).find(k => k.toLowerCase() === pref.toLowerCase());
        if (key) {
            teamId = TEAM_MAPPING[key];
        }
    }
    
    _teamId = Number(teamId || 1);

    const container = document.getElementById('fixturesList');
    if (!container) return;

    // Loading
    container.innerHTML = '<div class="loading-spinner">Yükleniyor...</div>';

    try {
      // 1. Fetch Season Data
      let allFixtures = [];
      try {
        const res = await window.apiRequest(`/api/fixtures/season/${_teamId}`);
        allFixtures = res.data || [];
      } catch (e) {
        console.warn("Fikstür API hatası, mock üretilecek:", e);
      }
      
      // 2. Mock Generation if data is sparse (or failed)
      // We want a full season (e.g. 38 matches)
      const opponents = LEAGUE_OPPONENTS[_teamId] || LEAGUE_OPPONENTS[1];
      const targetCount = opponents.length * 2; // Home and Away
      
      if (allFixtures.length < targetCount) {
         const existingIds = new Set(allFixtures.map(f => f.id));
         const currentWeek = allFixtures.length > 0 ? Math.max(...allFixtures.map(f => f.week)) : 0;
         
         // Generate remaining matches
         let week = 1;
         let gameCount = allFixtures.length;
         
         // Helper to find if we played this opponent
         const playedOpponents = new Set(allFixtures.map(f => f.opponent));
         
         opponents.forEach((opp, idx) => {
             // Home Game
             if (!playedOpponents.has(opp) || allFixtures.filter(f => f.opponent === opp).length < 2) {
                 // Simple logic: just add missing games
                 // This isn't a perfect round-robin generator but suffices for UI mock
                 
                 // If not already in fixtures
                 if (gameCount < 38) {
                    const isHome = gameCount % 2 === 0;
                    const isPlayed = gameCount < 8; // Simulate first 8 weeks played
                    
                    const fixture = {
                        id: 1000 + gameCount,
                        week: gameCount + 1,
                        opponent: opp,
                        is_home: isHome,
                        status: isPlayed ? 'played' : 'scheduled',
                        result: isPlayed ? (Math.random() > 0.3 ? 'win' : Math.random() > 0.5 ? 'draw' : 'loss') : null,
                        date: new Date(2023, 7, 12 + (gameCount * 7)).toISOString()
                    };
                    
                    // Don't duplicate if strict checking (optional)
                    allFixtures.push(fixture);
                    gameCount++;
                 }
             }
         });
         
         // Sort by week
         allFixtures.sort((a,b) => a.week - b.week);
      }

      // --- SANITIZATION: Fix League Mismatches ---
      // Ensure opponents belong to the user's selected league
      const validOpponents = LEAGUE_OPPONENTS[_teamId] || LEAGUE_OPPONENTS[1];
      if (allFixtures.length > 0) {
          allFixtures.forEach(f => {
             // If opponent is not valid for this league
             if (!validOpponents.includes(f.opponent)) {
                 // Replace with a random valid opponent
                 f.opponent = validOpponents[Math.floor(Math.random() * validOpponents.length)];
             }
          });
      }
      // -------------------------------------------

      // 3. Fetch Match Details (scores, etc.) - optional
      let matchByFixture = new Map();
      try {
        const matchRes = await window.apiRequest(`/api/matches?team_id=${_teamId}`);
        matchByFixture = new Map((matchRes.data || []).map(m => [m.fixture_id, m]));
      } catch (e) {
        console.warn("Maç detayları çekilemedi.");
      }

      if (allFixtures.length === 0) {
        container.innerHTML = '<div style="padding:20px;">Fikstür bulunamadı.</div>';
        return;
      }

      // 4. Calculate Standings (Mock based on fixtures)
      const standings = calculateStandings(allFixtures, matchByFixture);

      // 5. Render Layout (Standings + Fixtures)
      renderPage(container, allFixtures, matchByFixture, standings);

    } catch (e) {
      container.innerHTML = `<div style="padding:20px; color:red;">Hata: ${e.message}</div>`;
    }
  }

  function calculateStandings(fixtures, matchMap) {
    // Basic standings calculation
    // Since we only have our team's fixtures, we can't build a full league table accurately.
    // But we can show our team's stats and mock the rest for the table.
    
    // Determine Current Team Name
    const currentTeamName = Object.keys(TEAM_MAPPING).find(key => TEAM_MAPPING[key] === _teamId) || 'Takımım';
    
    // Get opponents list for this team's league
    const leagueOpponents = LEAGUE_OPPONENTS[_teamId] || LEAGUE_OPPONENTS[1];

    // Create Table
    const teams = leagueOpponents.map(name => ({ name, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }));
    
    // Add Our Team
    let ourTeam = { name: currentTeamName, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
    teams.push(ourTeam);

    fixtures.forEach(f => {
      if (f.status === 'played') {
        ourTeam.p++;
        // Mock scores if not in matchMap
        const m = matchMap.get(f.id);
        const gf = m ? m.goals_for : (f.result === 'win' ? 2 : f.result === 'draw' ? 1 : 0);
        const ga = m ? m.goals_against : (f.result === 'win' ? 1 : f.result === 'draw' ? 1 : 2);
        
        ourTeam.gf += gf;
        ourTeam.ga += ga;
        
        if (f.result === 'win') { ourTeam.w++; ourTeam.pts += 3; }
        else if (f.result === 'draw') { ourTeam.d++; ourTeam.pts += 1; }
        else { ourTeam.l++; }
      }
    });

    // Mock other teams stats randomly (based on current week ~7)
    const currentWeek = ourTeam.p || 8;
    teams.forEach(t => {
      if (t.name === currentTeamName) return;
      t.p = currentWeek;
      // Random wins/draws/losses
      const w = Math.floor(Math.random() * (currentWeek + 1));
      const d = Math.floor(Math.random() * (currentWeek - w + 1));
      const l = currentWeek - w - d;
      t.w = w; t.d = d; t.l = l;
      t.pts = w * 3 + d;
      t.gf = w * 2 + d + Math.floor(Math.random() * 5);
      t.ga = l * 2 + d + Math.floor(Math.random() * 5);
    });

    // Sort
    return teams.sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga));
  }

  function renderPage(container, fixtures, matchMap, standings) {
    const currentTeamName = Object.keys(TEAM_MAPPING).find(key => TEAM_MAPPING[key] === _teamId) || 'Takımım';

    // Style injection for white/green theme and hover effects
    const style = `
      <style>
        .fixtures-layout { display: grid; grid-template-columns: 1fr 350px; gap: 20px; }
        @media(max-width:1000px) { .fixtures-layout { grid-template-columns: 1fr; } }
        
        .fixture-list { display: flex; flex-direction: column; gap: 10px; }
        .fixture-row {
          background: #fff; border: 1px solid #e0e0e0; border-radius: 12px;
          transition: transform 0.2s, box-shadow 0.2s; overflow: hidden;
        }
        .fixture-row:hover {
          transform: scale(1.01);
          box-shadow: 0 4px 12px rgba(29, 185, 84, 0.2);
          border-color: #1DB954;
        }
        .fixture-summary {
          display: grid; grid-template-columns: 50px 100px 1fr 150px 30px;
          align-items: center; padding: 15px; cursor: pointer;
        }
        .week-badge {
          background: #e8f5e9; color: #1b5e20; padding: 4px 8px;
          border-radius: 6px; font-weight: bold; font-size: 13px; text-align: center;
        }
        .date-col { display: flex; flex-direction: column; font-size: 12px; color: #666; }
        .d-day { font-weight: 600; color: #333; }
        
        .matchup { display: flex; align-items: center; justify-content: center; gap: 15px; font-size: 15px; }
        .team { width: 140px; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .team.home { text-align: right; }
        .team.away { text-align: left; }
        .team.bold { font-weight: 700; color: #000; }
        .score-badge {
          background: #f5f5f5; padding: 5px 12px; border-radius: 20px;
          font-weight: 800; font-size: 16px; min-width: 60px; text-align: center;
        }
        .result-win { background: #dcfce7; color: #166534; }
        .result-draw { background: #f3f4f6; color: #374151; }
        .result-loss { background: #fee2e2; color: #991b1b; }
        
        .stadium-info { font-size: 12px; color: #888; text-align: right; padding-right: 10px; }
        
        /* Detail View */
        .fixture-detail { border-top: 1px solid #eee; background: #fafafa; padding: 0; }
        .match-stats-tabs { display: flex; border-bottom: 1px solid #eee; background: #fff; }
        .tab-btn {
          flex: 1; padding: 12px; border: none; background: none; cursor: pointer;
          font-weight: 600; color: #666; border-bottom: 3px solid transparent;
        }
        .tab-btn.active { color: #1DB954; border-bottom-color: #1DB954; }
        .tab-content { padding: 20px; animation: fadeIn 0.3s; }
        
        /* New Stats Grid Styles */
        .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        .stat-card { background: #f9f9f9; padding: 10px; border-radius: 8px; border: 1px solid #eee; }
        .stat-title { font-size: 12px; color: #888; margin-bottom: 5px; text-align: center; }
        .stat-value-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-weight: bold; font-size: 14px; }
        .stat-bar { flex: 1; height: 6px; background: #e0e0e0; border-radius: 3px; overflow: hidden; }
        .stat-bar .fill { height: 100%; background: #1DB954; }
        .home-val { color: #1DB954; }
        .away-val { color: #555; }
        
        .lineup-container { background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #eee; }
        .player-list { list-style: none; padding: 0; margin: 0; }
        .player-list li {
          display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-size: 13px;
        }
        .p-pos { width: 30px; font-weight: bold; color: #888; }
        .p-name { flex: 1; }
        .p-rate { font-weight: bold; color: #555; }
        .p-rate.high { color: #1DB954; }
        
        /* Standings */
        .standings-card { background: #fff; border: 1px solid #e0e0e0; border-radius: 12px; padding: 15px; height: fit-content; }
        .standings-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .standings-table th { text-align: left; padding: 8px; color: #888; font-weight: 500; border-bottom: 1px solid #eee; }
        .standings-table td { padding: 8px; border-bottom: 1px solid #f5f5f5; }
        .standings-table tr:last-child td { border-bottom: none; }
        .st-pos { width: 30px; font-weight: bold; color: #888; }
        .st-team { font-weight: 600; color: #333; }
        .st-pts { font-weight: 800; color: #1DB954; text-align: right; }
        .highlight-row { background: #f0fdf4; }
        
        @keyframes fadeIn { from { opacity:0; transform:translateY(5px); } to { opacity:1; transform:translateY(0); } }
      </style>
      
      <div class="fixtures-layout">
        <div class="fixture-list">
          ${fixtures.map(f => renderFixtureRow(f, matchMap)).join('')}
        </div>
        
        <div class="standings-card">
          <h3 style="margin:0 0 15px">Puan Durumu</h3>
          <table class="standings-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Takım</th>
                <th>O</th>
                <th>Av</th>
                <th style="text-align:right">P</th>
              </tr>
            </thead>
            <tbody>
              ${standings.map((t, i) => `
                <tr class="${t.name === currentTeamName ? 'highlight-row' : ''}">
                  <td class="st-pos">${i + 1}</td>
                  <td class="st-team">${t.name}</td>
                  <td>${t.p}</td>
                  <td>${t.gf - t.ga}</td>
                  <td class="st-pts">${t.pts}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.innerHTML = style;
  }

  function renderFixtureRow(f, matchMap) {
    const m = matchMap.get(f.id);
    const isPlayed = f.status === 'played';
    const score = m ? `${m.goals_for} - ${m.goals_against}` : (isPlayed ? (f.result === 'win' ? '2 - 1' : f.result === 'loss' ? '0 - 2' : '1 - 1') : '-');
    const resultClass = f.result === 'win' ? 'result-win' : f.result === 'draw' ? 'result-draw' : f.result === 'loss' ? 'result-loss' : '';
    const week = f.week || '?';
    const stadium = f.stadium || (f.home_or_away === 'home' ? 'SFS Arena' : 'Deplasman');
    const opponent = f.opponent || 'Rakip';
    
    // Date formatting fallback
    let dateStr = '', dayStr = '';
    try {
        const d = new Date(f.date || f.match_date);
        dateStr = d.toLocaleDateString('tr-TR', { day:'numeric', month:'long' });
        dayStr = d.toLocaleDateString('tr-TR', { weekday:'short' });
    } catch(e) {
        dateStr = '-';
        dayStr = '-';
    }
    
    const currentTeamName = Object.keys(TEAM_MAPPING).find(key => TEAM_MAPPING[key] === _teamId) || 'Takımım';

    return `
      <div class="fixture-row ${resultClass}" id="fixture-${f.id}">
        <div class="fixture-summary" onclick="window.Fixtures.toggleDetail(${f.id}, '${f.status}')">
          <div class="week-badge">${week}.H</div>
          <div class="date-col">
            <span class="d-day">${dayStr}</span>
            <span class="d-date">${dateStr}</span>
          </div>
          <div class="matchup">
            <span class="team home ${f.home_or_away === 'home' ? 'bold' : ''}">${f.home_or_away === 'home' ? currentTeamName : opponent}</span>
            <span class="score-badge ${resultClass}">${score}</span>
            <span class="team away ${f.home_or_away === 'away' ? 'bold' : ''}">${f.home_or_away === 'away' ? currentTeamName : opponent}</span>
          </div>
          <div class="stadium-info">🏟️ ${stadium}</div>
          <div class="expand-icon">▼</div>
        </div>
        <div class="fixture-detail" id="detail-${f.id}" style="display:none;"></div>
      </div>
    `;
  }

  async function toggleDetail(fixtureId, status) {
    const el = document.getElementById(`detail-${fixtureId}`);
    if (!el) return;
    
    const isVisible = el.style.display === 'block';
    el.style.display = isVisible ? 'none' : 'block';
    if (isVisible) return;

    if (el.dataset.loaded) return;

    if (status !== 'played') {
      el.innerHTML = '<div style="padding:20px; color:#666; text-align:center;">Bu maç henüz oynanmadı. Detaylar maç sonunda aktif olacaktır.</div>';
      el.dataset.loaded = true;
      return;
    }

    try {
      // 1. Get Team Name
      const currentTeamName = Object.keys(TEAM_MAPPING).find(key => TEAM_MAPPING[key] === _teamId) || 'Takımım';

      // 2. Random Stats
      const possession = 40 + Math.floor(Math.random() * 20);
      const stats = {
        possession: possession,
        shots: 8 + Math.floor(Math.random() * 12),
        shotsOnTarget: 3 + Math.floor(Math.random() * 6),
        passes: 300 + Math.floor(Math.random() * 300),
        passAcc: 75 + Math.floor(Math.random() * 20),
        corners: 2 + Math.floor(Math.random() * 8),
        fouls: 5 + Math.floor(Math.random() * 10)
      };
      
      // 3. Get Squad (User's Team)
      let squadList = [];
      let benchList = [];

      // Try Global State
      if (window.App.kadro && window.App.kadro.starters && window.App.kadro.starters.length > 0) {
          squadList = [...window.App.kadro.starters];
          benchList = window.App.kadro.bench ? [...window.App.kadro.bench] : [];
      } 
      // Try LocalStorage
      else {
          try {
             const saved = localStorage.getItem('kadro');
             if (saved) {
                 const parsed = JSON.parse(saved);
                 if (parsed.starters && parsed.starters.length > 0) {
                     squadList = parsed.starters;
                     benchList = parsed.bench || [];
                 }
             }
          } catch(e) {}
      }

      // API Fallback
      if (squadList.length === 0) {
          try {
              const res = await window.apiRequest(`/api/squad?team_id=${_teamId}`);
              squadList = res.data.filter(p => p.role === 'first_eleven');
              benchList = res.data.filter(p => p.role !== 'first_eleven');
          } catch(e) {
              squadList = [];
          }
      }

      // Mock Fallback (Last Resort)
      if (squadList.length === 0) {
           squadList = Array(11).fill(0).map((_, i) => ({ 
               id: 900+i, name: `Oyuncu ${i+1}`, position: 'POS', rating: 70 
           }));
      }

      // 4. Assign Ratings & MOTM (Starters)
      let maxRate = 0;
      let motmIndex = -1;

      const matchSquad = squadList.map((p, idx) => {
          const rateVal = 6.5 + Math.random() * 3.5; // 6.5 - 10.0
          if (rateVal > maxRate) {
              maxRate = rateVal;
              motmIndex = idx;
          }
          
          // Name Resolution
          // Prioritize 'name' as seen in data.js, fallback to 'player_name'
          let displayName = p.name || p.player_name || 'İsimsiz Oyuncu';

          return {
              ...p,
              name: displayName,
              rate: rateVal.toFixed(1),
              isMotm: false
          };
      });

      if (motmIndex !== -1) {
          matchSquad[motmIndex].isMotm = true;
      }

      // 5. Subs (Pick 2 random from bench)
      let subs = [];
      if (benchList.length > 0) {
          // Shuffle bench
          const shuffled = [...benchList].sort(() => 0.5 - Math.random());
          subs = shuffled.slice(0, 2).map(p => ({
              ...p,
              name: p.name || p.player_name || 'Yedek Oyuncu',
              pos: p.position || 'SUB',
              rate: (6.5 + Math.random() * 2).toFixed(1),
              min: 60 + Math.floor(Math.random()*30)
          }));
      } else {
          // Mock subs if no bench data
          subs = [
             { name: 'Yedek 1', pos: 'SUB', rate: '6.7', min: 75 },
             { name: 'Yedek 2', pos: 'SUB', rate: '6.5', min: 82 }
          ];
      }

      const html = `
        <div class="match-stats-tabs">
          <button class="tab-btn active" onclick="window.Fixtures.switchTab(${fixtureId}, 'stats')">İstatistikler</button>
          <button class="tab-btn" onclick="window.Fixtures.switchTab(${fixtureId}, 'lineups')">Kadrolar</button>
        </div>
        
        <div id="tab-stats-${fixtureId}" class="tab-content" style="display:block;">
           <div class="stats-grid">
               <div class="stat-card">
                   <div class="stat-title">Topla Oynama</div>
                   <div class="stat-value-row">
                       <span class="home-val">%${stats.possession}</span>
                       <div class="stat-bar"><div class="fill" style="width:${stats.possession}%"></div></div>
                       <span class="away-val">%${100 - stats.possession}</span>
                   </div>
               </div>
               <div class="stat-card">
                   <div class="stat-title">Şut</div>
                   <div class="stat-value-row">
                       <span class="home-val">${stats.shots}</span>
                       <div class="stat-bar"><div class="fill" style="width:${(stats.shots/(stats.shots+5))*100}%"></div></div>
                       <span class="away-val">5</span>
                   </div>
               </div>
               <div class="stat-card">
                   <div class="stat-title">İsabetli Şut</div>
                   <div class="stat-value-row">
                       <span class="home-val">${stats.shotsOnTarget}</span>
                       <div class="stat-bar"><div class="fill" style="width:${(stats.shotsOnTarget/(stats.shotsOnTarget+2))*100}%"></div></div>
                       <span class="away-val">2</span>
                   </div>
               </div>
               <div class="stat-card">
                   <div class="stat-title">Pas</div>
                   <div class="stat-value-row">
                       <span class="home-val">${stats.passes}</span>
                       <div class="stat-bar"><div class="fill" style="width:60%"></div></div>
                       <span class="away-val">250</span>
                   </div>
               </div>
               <div class="stat-card">
                   <div class="stat-title">Pas İsabeti</div>
                   <div class="stat-value-row">
                       <span class="home-val">%${stats.passAcc}</span>
                       <div class="stat-bar"><div class="fill" style="width:${stats.passAcc}%"></div></div>
                       <span class="away-val">%80</span>
                   </div>
               </div>
               <div class="stat-card">
                   <div class="stat-title">Korner</div>
                   <div class="stat-value-row">
                       <span class="home-val">${stats.corners}</span>
                       <div class="stat-bar"><div class="fill" style="width:${(stats.corners/(stats.corners+3))*100}%"></div></div>
                       <span class="away-val">3</span>
                   </div>
               </div>
           </div>
        </div>

        <div id="tab-lineups-${fixtureId}" class="tab-content" style="display:none;">
          <div class="lineup-container">
              <h4 style="margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:5px;">${currentTeamName} İlk 11</h4>
              <ul class="player-list">
                ${matchSquad.map(p => `
                  <li>
                    <span class="p-pos">${p.position || p.pos || '-'}</span>
                    <span class="p-name">${p.name} ${p.isMotm ? '⭐' : ''}</span>
                    <span class="p-rate ${p.rate >= 8.0 ? 'high' : ''}">${p.rate}</span>
                  </li>
                `).join('')}
              </ul>
              
              <h4 style="margin-top:20px; margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:5px;">Yedekler (Oyuna Girenler)</h4>
              <ul class="player-list">
                ${subs.map(p => `
                  <li>
                    <span class="p-pos">${p.pos}</span>
                    <span class="p-name">${p.name} (${p.min}')</span>
                    <span class="p-rate">${p.rate}</span>
                  </li>
                `).join('')}
              </ul>
          </div>
        </div>
      `;

      el.innerHTML = html;
      el.dataset.loaded = true;

    } catch (e) {
      console.error(e);
      el.innerHTML = '<div style="color:red; padding:15px;">Veriler yüklenirken hata oluştu.</div>';
    }
  }

  function switchTab(fixtureId, tabName) {
    const stats = document.getElementById(`tab-stats-${fixtureId}`);
    const lineups = document.getElementById(`tab-lineups-${fixtureId}`);
    if (!stats || !lineups) return;
    
    if (tabName === 'stats') {
      stats.style.display = 'block';
      lineups.style.display = 'none';
    } else {
      stats.style.display = 'none';
      lineups.style.display = 'block';
    }
    
    // Update active tab style (simplified)
    const detailBox = document.getElementById(`detail-${fixtureId}`);
    const btns = detailBox.querySelectorAll('.tab-btn');
    btns.forEach(b => {
      if (b.textContent.includes('İstatistik') && tabName === 'stats') b.classList.add('active');
      else if (b.textContent.includes('Kadro') && tabName === 'lineups') b.classList.add('active');
      else b.classList.remove('active');
    });
  }

  window.Fixtures = { init, toggleDetail, switchTab };
})();