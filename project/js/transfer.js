(function(){
  const TEAM_MAPPING = {
    'Galatasaray': 1,
    'Fenerbahçe': 2,
    'Beşiktaş': 3,
    'Real Madrid': 4,
    'Barcelona': 5,
    'Liverpool': 6,
    'Manchester City': 7,
    'Atletico Madrid': 8
  };

  async function loadTransferPage() {
    // --- INJECT CUSTOM CSS FOR TRANSFER PAGE ---
    const styleId = 'transfer-page-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        .transfer-card-hover {
          position: relative;
          overflow: hidden;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .transfer-card-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        
        .card-action-overlay {
          position: absolute;
          right: 0;
          top: 0;
          bottom: 0;
          width: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.95);
          opacity: 0;
          transition: opacity 0.2s ease;
          z-index: 10;
          border-left: 1px solid #f0f0f0;
          border-top-right-radius: 12px;
          border-bottom-right-radius: 12px;
        }
        
        .transfer-card-hover:hover .card-action-overlay {
          opacity: 1;
        }

        .action-icon-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }

        .action-icon-btn:hover {
          transform: scale(1.15);
        }
        
        .action-icon-btn svg {
          width: 20px;
          height: 20px;
          stroke-width: 2.5;
        }
      `;
      document.head.appendChild(style);
    }

    const app = document.getElementById('app-view');
    
    // Determine Team ID
    let teamId = 1;
    if (window.App.currentUser && window.App.currentUser.team_preference) {
        teamId = TEAM_MAPPING[window.App.currentUser.team_preference] || 1;
    }
    
    // MOCK SQUADS FALLBACK (Data for specific teams)
    const MOCK_SQUADS_FALLBACK = {
        // Galatasaray (1)
        1: [
            { id: 58, name: 'Fernando Muslera', position: 'GK', rating: 82, age: 37 },
            { id: 59, name: 'Mauro Icardi', position: 'FW', rating: 83, age: 31 },
            { id: 60, name: 'Dries Mertens', position: 'FW', rating: 80, age: 37 },
            { id: 61, name: 'Lucas Torreira', position: 'MF', rating: 82, age: 28 },
            { id: 62, name: 'Davinson Sanchez', position: 'DF', rating: 81, age: 27 },
            { id: 63, name: 'Kerem Akturkoglu', position: 'FW', rating: 79, age: 25 },
            { id: 64, name: 'Baris Alper Yilmaz', position: 'FW', rating: 78, age: 24 },
            { id: 65, name: 'Victor Nelsson', position: 'DF', rating: 79, age: 25 }
        ],
        // Fenerbahçe (2)
        2: [
            { id: 1, name: 'Dominik Livakovic', position: 'GK', rating: 84, age: 29 },
            { id: 2, name: 'Bright Osayi-Samuel', position: 'DF', rating: 78, age: 26 },
            { id: 6, name: 'Fred', position: 'MF', rating: 82, age: 31 },
            { id: 8, name: 'Sebastian Szymanski', position: 'MF', rating: 83, age: 25 },
            { id: 9, name: 'Dusan Tadic', position: 'FW', rating: 85, age: 35 },
            { id: 10, name: 'Edin Dzeko', position: 'FW', rating: 84, age: 38 },
            { id: 3, name: 'Rodrigo Becao', position: 'DF', rating: 79, age: 28 },
            { id: 4, name: 'Alexander Djiku', position: 'DF', rating: 80, age: 29 }
        ],
        // Beşiktaş (3)
        3: [
            { id: 66, name: 'Gedson Fernandes', position: 'MF', rating: 80, age: 25 },
            { id: 67, name: 'Rafa Silva', position: 'MF', rating: 83, age: 31 },
            { id: 68, name: 'Ciro Immobile', position: 'FW', rating: 82, age: 34 },
            { id: 69, name: 'Milot Rashica', position: 'FW', rating: 77, age: 27 },
            { id: 70, name: 'Semih Kilicsoy', position: 'FW', rating: 75, age: 18 },
            { id: 73, name: 'Ugurcan Cakir', position: 'GK', rating: 79, age: 28 } // Mock transfer
        ],
        // Real Madrid (4)
        4: [
            { id: 30, name: 'Thibaut Courtois', position: 'GK', rating: 90, age: 32 },
            { id: 24, name: 'Vinicius Jr', position: 'FW', rating: 89, age: 23 },
            { id: 31, name: 'Jude Bellingham', position: 'MF', rating: 87, age: 20 },
            { id: 32, name: 'Luka Modric', position: 'MF', rating: 87, age: 38 },
            { id: 44, name: 'Federico Valverde', position: 'MF', rating: 88, age: 25 },
            { id: 79, name: 'Eder Militao', position: 'DF', rating: 86, age: 26 },
            { id: 80, name: 'David Alaba', position: 'DF', rating: 85, age: 31 },
            { id: 81, name: 'Eduardo Camavinga', position: 'MF', rating: 84, age: 21 },
            { id: 83, name: 'Rodrygo', position: 'FW', rating: 86, age: 23 }
        ],
        // Barcelona (5)
        5: [
            { id: 42, name: 'Marc-Andre ter Stegen', position: 'GK', rating: 89, age: 32 },
            { id: 33, name: 'Robert Lewandowski', position: 'FW', rating: 90, age: 35 },
            { id: 45, name: 'Pedri', position: 'MF', rating: 86, age: 21 },
            { id: 46, name: 'Gavi', position: 'MF', rating: 83, age: 19 },
            { id: 87, name: 'Frenkie de Jong', position: 'MF', rating: 87, age: 27 },
            { id: 88, name: 'Ilkay Gundogan', position: 'MF', rating: 86, age: 33 },
            { id: 84, name: 'Ronald Araujo', position: 'DF', rating: 85, age: 25 },
            { id: 89, name: 'Lamine Yamal', position: 'FW', rating: 80, age: 16 }
        ],
        // Liverpool (6)
        6: [
            { id: 25, name: 'Mohamed Salah', position: 'FW', rating: 89, age: 32 },
            { id: 28, name: 'Virgil van Dijk', position: 'DF', rating: 89, age: 32 },
            { id: 29, name: 'Alisson', position: 'GK', rating: 89, age: 31 },
            { id: 56, name: 'Trent Alexander-Arnold', position: 'DF', rating: 86, age: 25 }
        ],
        // Man City (7)
        7: [
            { id: 19, name: 'Erling Haaland', position: 'FW', rating: 91, age: 23 },
            { id: 21, name: 'Kevin De Bruyne', position: 'MF', rating: 91, age: 32 },
            { id: 22, name: 'Rodri', position: 'MF', rating: 89, age: 27 },
            { id: 27, name: 'Ruben Dias', position: 'DF', rating: 89, age: 27 },
            { id: 41, name: 'Ederson', position: 'GK', rating: 88, age: 30 },
            { id: 104, name: 'Phil Foden', position: 'MF', rating: 87, age: 24 },
            { id: 26, name: 'Bernardo Silva', position: 'MF', rating: 88, age: 29 }
        ],
        // Atletico Madrid (8)
        8: [
            { id: 43, name: 'Jan Oblak', position: 'GK', rating: 88, age: 31 },
            { id: 35, name: 'Antoine Griezmann', position: 'FW', rating: 88, age: 33 },
            { id: 93, name: 'Koke', position: 'MF', rating: 83, age: 32 },
            { id: 94, name: 'Rodrigo De Paul', position: 'MF', rating: 84, age: 30 },
            { id: 92, name: 'Jose Maria Gimenez', position: 'DF', rating: 83, age: 29 }
        ]
    };

    // MOCK STAR RECOMMENDATIONS (Specific to each team)
    const MOCK_STAR_RECOMMENDATIONS = [
        // GS Recommendations
        { id: 901, name: 'De Bruyne', position: 'MF', rating: 91, market_value: 60000000, team_id: 1, image: 'https://tmssl.akamaized.net/images/portrait/header/88755-1662000000.jpg', is_star: true, reason: 'Orta saha için mükemmel takviye' },
        { id: 902, name: 'Salah', position: 'FW', rating: 89, market_value: 50000000, team_id: 1, image: 'https://tmssl.akamaized.net/images/portrait/header/148455-1662000000.jpg', is_star: true, reason: 'Hücum hattını güçlendirir' },
        
        // FB Recommendations
        { id: 903, name: 'Benzema', position: 'FW', rating: 88, market_value: 15000000, team_id: 2, image: 'https://tmssl.akamaized.net/images/portrait/header/18922-1662000000.jpg', is_star: true, reason: 'Tecrübeli golcü' },
        { id: 904, name: 'Modric', position: 'MF', rating: 87, market_value: 10000000, team_id: 2, image: 'https://tmssl.akamaized.net/images/portrait/header/27992-1662000000.jpg', is_star: true, reason: 'Oyun aklı' },

        // BJK Recommendations
        { id: 905, name: 'Reus', position: 'MF', rating: 85, market_value: 8000000, team_id: 3, image: 'https://tmssl.akamaized.net/images/portrait/header/33696-1662000000.jpg', is_star: true, reason: 'Lider oyuncu ihtiyacı' },
        { id: 906, name: 'Hummels', position: 'DF', rating: 84, market_value: 6000000, team_id: 3, image: 'https://tmssl.akamaized.net/images/portrait/header/39728-1662000000.jpg', is_star: true, reason: 'Defans lideri' },

        // Real Madrid (4)
        { id: 907, name: 'Mbappe', position: 'FW', rating: 92, market_value: 180000000, team_id: 4, image: 'https://tmssl.akamaized.net/images/portrait/header/342229-1682683695.jpg', is_star: true, reason: 'Galactico transferi' },
        { id: 908, name: 'Davies', position: 'DF', rating: 86, market_value: 60000000, team_id: 4, image: 'https://tmssl.akamaized.net/images/portrait/header/424204-1662000000.jpg', is_star: true, reason: 'Sol bek takviyesi' },

        // Barcelona (5)
        { id: 909, name: 'Bernardo Silva', position: 'MF', rating: 88, market_value: 80000000, team_id: 5, image: 'https://tmssl.akamaized.net/images/portrait/header/241641-1662000000.jpg', is_star: true, reason: 'Orta saha yaratıcılığı' },
        { id: 910, name: 'Kimmich', position: 'MF', rating: 87, market_value: 75000000, team_id: 5, image: 'https://tmssl.akamaized.net/images/portrait/header/161056-1662000000.jpg', is_star: true, reason: 'Pivot ihtiyacı' },

        // Liverpool (6)
        { id: 911, name: 'Wirtz', position: 'MF', rating: 86, market_value: 100000000, team_id: 6, image: 'https://tmssl.akamaized.net/images/portrait/header/578539-1662000000.jpg', is_star: true, reason: 'Geleceğin yıldızı' },
        { id: 912, name: 'Inacio', position: 'DF', rating: 83, market_value: 40000000, team_id: 6, image: 'https://tmssl.akamaized.net/images/portrait/header/655883-1707000000.jpg', is_star: true, reason: 'Stoper takviyesi' },

        // Man City (7)
        { id: 913, name: 'Paqueta', position: 'MF', rating: 85, market_value: 65000000, team_id: 7, image: 'https://tmssl.akamaized.net/images/portrait/header/444638-1662000000.jpg', is_star: true, reason: 'Rotasyon derinliği' },
        { id: 914, name: 'Savio', position: 'FW', rating: 82, market_value: 40000000, team_id: 7, image: 'https://tmssl.akamaized.net/images/portrait/header/655883-1707000000.jpg', is_star: true, reason: 'Kanat alternatifi' },

        // Atletico (8)
        { id: 915, name: 'Dybala', position: 'FW', rating: 86, market_value: 25000000, team_id: 8, image: 'https://tmssl.akamaized.net/images/portrait/header/206050-1662000000.jpg', is_star: true, reason: 'Yaratıcı forvet' },
        { id: 916, name: 'Hincapie', position: 'DF', rating: 84, market_value: 35000000, team_id: 8, image: 'https://tmssl.akamaized.net/images/portrait/header/655883-1707000000.jpg', is_star: true, reason: 'Savunma sertliği' }
    ];

    // Set basic structure with Finance Header AT THE TOP
    app.innerHTML = `
      <div style="padding: 20px; max-width: 1200px; margin: 0 auto;">
        <h2 style="margin-bottom:20px;">Transfer Merkezi</h2>

        <!-- 1. Budget Bar (Top Priority) -->
        <div id="financeHeader" style="margin-bottom: 24px;"></div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:24px;">
           <!-- Sell List -->
           <div>
             <h3 style="margin-bottom:16px; color:#d32f2f;">Satılık Listesi (Gönderilecekler)</h3>
             <div id="transferSend" style="display:flex; flex-direction:column; gap:16px;"></div>
           </div>

           <!-- Buy List -->
           <div>
             <h3 style="margin-bottom:16px; color:#1DB954;">Transfer Önerileri (Alınacaklar)</h3>
             <div id="transferBuy" style="display:flex; flex-direction:column; gap:16px;"></div>
           </div>
        </div>
      </div>
    `;

    const containerSell = document.getElementById('transferSend');
    const containerBuy = document.getElementById('transferBuy');
    const financeHeader = document.getElementById('financeHeader'); 
    
    try {
      // 1. Load Team Finance Data & Render Bar
      let budget = 0;
      let used = 0;
      try {
        const t = await window.apiRequest(`/api/team/${teamId}`); 
        const teamData = t.data || {};
        budget = Number(teamData.budget || 50000000); 
        used = Number(teamData.total_salary_expense || 0); 
      } catch (e) {
        console.warn("Finance load error", e);
        budget = 50000000; used = 20000000; // Mock
      }

      // Calculate Remaining Budget (Health)
      const remaining = Math.max(0, budget - used);
      const pct = budget > 0 ? Math.round((remaining / budget) * 100) : 0;
      
      if (financeHeader) {
        financeHeader.innerHTML = `
          <div style="padding: 20px; background: #fff; border-radius: 16px; border: 1px solid #eee; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
               <span style="font-weight:700; color:#333; font-size: 16px;">Bütçe Durumu</span>
               <span style="font-size:14px; color:#555; font-weight:600;">
                 <span style="color:#1DB954;">${remaining.toLocaleString('tr-TR')} $</span> / ${budget.toLocaleString('tr-TR')} $
               </span>
            </div>
            <!-- Health Bar Container -->
            <div style="height: 32px; background-color: #f0f0f0; border-radius: 16px; overflow: hidden; position: relative;">
              <!-- Filled Part (Health) -->
              <div style="width:${pct}%; background: linear-gradient(90deg, #1DB954, #1ed760); height: 100%; display:flex; align-items:center; justify-content:center; color:white; font-size:13px; font-weight:bold; transition: width 1s ease; box-shadow: 0 0 10px rgba(29,185,84,0.3);">
                %${pct} Kullanılabilir
              </div>
            </div>
            <div style="text-align:right; font-size:12px; color:#999; margin-top:8px;">Toplam Bütçeye Oran</div>
          </div>
        `;
      }

      // 2. Load Players from User's Team (players tablosundan team_id ile)
      let teamPlayers = [];
      let allPlayers = [];
      
      // Try API to get all players first (for BUY list)
      try {
          const allPlayersRes = await window.apiRequest(`/api/players`);
          if (allPlayersRes.success && Array.isArray(allPlayersRes.data)) {
              allPlayers = allPlayersRes.data;
          }
      } catch (e) {
          console.warn("All players API error", e);
      }

      // Try API to get players by team_id
      try {
          const playersRes = await window.apiRequest(`/api/players?team_id=${teamId}`);
          if (playersRes.success && Array.isArray(playersRes.data)) {
              teamPlayers = playersRes.data;
          }
      } catch (e) { 
          console.warn("Players API error, trying fallback", e);
      }

      // Fallback: Use DataAPI and filter by team_id if available
      if (teamPlayers.length === 0 || allPlayers.length === 0) {
          try {
              const dataApiPlayers = window.DataAPI ? window.DataAPI.getPlayers() : [];
              if (allPlayers.length === 0) {
                  allPlayers = dataApiPlayers;
              }
              // Filter by team_id if available in mock data
              if (teamPlayers.length === 0) {
                  teamPlayers = dataApiPlayers.filter(p => p.team_id === teamId || (teamId === 1 && !p.team_id));
              }
              
              // If still empty, use team-specific mock data
              if (teamPlayers.length === 0 && MOCK_SQUADS_FALLBACK[teamId]) {
                  teamPlayers = MOCK_SQUADS_FALLBACK[teamId];
              }
          } catch (e) {
              console.warn("DataAPI fallback error", e);
              // Last resort: use mock squad data
              if (teamPlayers.length === 0 && MOCK_SQUADS_FALLBACK[teamId]) {
                  teamPlayers = MOCK_SQUADS_FALLBACK[teamId];
              }
          }
      }

      // 3. Filter & Select EXACTLY 3 items for SELL List from team players
      // Logic: Calculate "Sell Score" based on Rating (lower is better to sell) and Age (older is better to sell).
      // Score = (Age - 20) + (95 - Rating). Higher score -> Sell candidate.
      
      let sellList = teamPlayers.map(p => {
          const age = p.age || 25;
          const rating = p.rating || 75;
          const score = (age - 20) + (95 - rating);
          
          return {
            id: p.id,
            name: p.name || 'İsimsiz',
            position: p.position,
            rating: rating,
            age: age,
            sellScore: score,
            market_value: rating * 100000
          };
      });

      // Sort by Sell Score Descending (Highest score first)
      sellList.sort((a,b) => b.sellScore - a.sellScore);
      
      // Take top 3
      sellList = sellList.slice(0, 3);

      // Ensure we have 3 items (Fallback)
      while (sellList.length < 3) {
        sellList.push({
           id: 99000 + sellList.length,
           name: `Yedek Oyuncu ${sellList.length+1}`,
           position: 'MF',
           rating: 60 + Math.floor(Math.random()*10),
           age: 20,
           market_value: 500000
        });
      }
      sellList = sellList.slice(0, 3);

      // BUY List: 3 Players
      // Start with Star Recommendations for this team
      const stars = MOCK_STAR_RECOMMENDATIONS.filter(s => s.team_id === teamId);
      let buyList = [...stars];

      // Fill remaining spots with top rated players NOT in user's team
      // Get IDs of players in user's team to exclude them
      const teamPlayerIds = new Set(teamPlayers.map(p => p.id || p.player_id));
      const potentialBuys = allPlayers.filter(p => !teamPlayerIds.has(p.id)).sort((a,b) => (b.rating || 75) - (a.rating || 75));
      
      for (const p of potentialBuys) {
          if (buyList.length >= 3) break;
          // Avoid duplicates
          if (!buyList.find(b => b.name === p.name)) {
             buyList.push(p);
          }
      }
      buyList = buyList.slice(0, 3); // Ensure max 3

      // 4. Render
      if (containerSell) {
        containerSell.innerHTML = sellList.map(r => renderPlayerCard(r, 'sell')).join('');
      }
      if (containerBuy) {
        containerBuy.innerHTML = buyList.map(r => renderPlayerCard(r, 'buy')).join('');
      }

    } catch(e) {
      console.error(e);
      if (containerSell) containerSell.innerHTML = `<div class="card">Hata: ${e.message}</div>`;
      if (containerBuy) containerBuy.innerHTML = `<div class="card">Hata: ${e.message}</div>`;
    }
  }

  function renderPlayerCard(p, type) {
    const isBuy = type === 'buy';
    
    // Icons
    const iconDeal = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`; // Check/Deal
    const iconTrash = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`; // Trash

    const actionIcon = isBuy ? iconDeal : iconTrash;
    const btnColor = isBuy ? '#1DB954' : '#d32f2f'; 
    const actionTitle = isBuy ? 'Takıma Al' : 'Takımdan Gönder';
    const actionFn = isBuy ? `alert('Transfer teklifi yapıldı: ${p.name}')` : `alert('Oyuncu satış listesine konuldu: ${p.name}')`;

    // Replicating Dashboard Card Structure (using article as seen in dashboard.js)
    return `
      <article class="player-card transfer-card-hover" data-id="${p.id}" onclick="window.DataAPI.openPlayerDetails(${p.id}, '${p.name.replace(/'/g, "\\'")}')" style="position: relative;">
        
        <!-- Hover Action Overlay (Left Side) -->
        <div class="card-action-overlay" onclick="event.stopPropagation(); ${actionFn}" title="${actionTitle}">
           <div class="action-icon-btn" style="background: ${btnColor}; color: white;">
             ${actionIcon}
           </div>
        </div>

        <img class="icon" src="./assets/icons/user.svg" alt="${p.name}" />
        <div>
          <div class="name">${p.name}</div>
          ${p.reason ? `<div style="font-size:11px; color:#1DB954; font-weight:600; margin-bottom:4px;">${p.reason}</div>` : ''}
          <div class="meta">
            <span class="badge">R: ${p.rating}</span>
            <span class="badge">${p.position}</span>
            <span class="badge">Yaş: ${p.age || 25}</span>
          </div>
        </div>
      </article>
    `;
  }

  window.Transfer = { loadTransferPage };
})();
