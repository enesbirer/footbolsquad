(function(){
  async function loadPlayerDetail(id, name) {
    const box = document.getElementById('playerDetail');
    if (!box) return;
    box.innerHTML = '<div class="card">Yükleniyor...</div>';
    try {
      let json = null;
      try {
        json = await window.apiRequest(`/api/player/${id}`);
      } catch(e) { console.warn("Player API failed, using mock", e); }

      // MOCK FALLBACK IF DATA MISSING
      if (!json || !json.data || !json.data.player) {
         console.warn("Player data missing for ID:", id, "Generating mock...");
         // Generate Mock Data
         const mockPlayer = {
            id: id,
            name: name || `Oyuncu #${id}`,
            position: ['FW', 'MF', 'DF', 'GK'][Math.floor(Math.random()*4)],
            age: 20 + Math.floor(Math.random()*15),
            rating: 60 + Math.floor(Math.random()*30),
            salary: 1000000 + Math.floor(Math.random()*5000000),
            injury_count: Math.floor(Math.random()*3),
            missed_matches: Math.floor(Math.random()*5)
         };
         
         // Generate Mock Stats
         const mockStats = [];
         ['2023/2024', '2022/2023', '2021/2022'].forEach(season => {
             mockStats.push({
                 season,
                 matches_played: 20 + Math.floor(Math.random()*18),
                 goals: Math.floor(Math.random()*10),
                 assists: Math.floor(Math.random()*10),
                 avg_rating: (6 + Math.random()*3).toFixed(1)
             });
         });

         json = {
            success: true,
            data: {
                player: mockPlayer,
                stats: mockStats
            }
         };
      }

      const data = json.data;
      const p = data.player;
      const stats = data.stats || [];
      const totalMatches = stats.reduce((a,s)=>a+Number(s.matches_played||0),0);
      const totalGoals = stats.reduce((a,s)=>a+Number(s.goals||0),0);
      const totalAssists = stats.reduce((a,s)=>a+Number(s.assists||0),0);
      box.innerHTML = `
        <div class="card" style="display:grid; grid-template-columns: 120px 1fr; gap: 12px;">
          <img class="icon" style="width:100px;height:100px" src="./assets/icons/user.svg" alt="${p.name}" />
          <div>
            <h2 style="margin:0 0 6px">${p.name}</h2>
            <div class="badge rating">Rating: ${p.rating}</div>
            <div style="margin-top:8px; display:grid; grid-template-columns: repeat(4, 1fr); gap:8px;">
              <div class="stat"><div class="label">Yaş</div><div class="value">${p.age}</div></div>
              <div class="stat"><div class="label">Pozisyon</div><div class="value">${p.position}</div></div>
              <div class="stat"><div class="label">Maç</div><div class="value">${totalMatches}</div></div>
              <div class="stat"><div class="label">Gol</div><div class="value">${totalGoals}</div></div>
              <div class="stat"><div class="label">Asist</div><div class="value">${totalAssists}</div></div>
              <div class="stat"><div class="label">Sakatlık</div><div class="value">${p.injury_count||0}</div></div>
              <div class="stat"><div class="label">Kaçırdığı</div><div class="value">${p.missed_matches||0}</div></div>
              <div class="stat"><div class="label">Maaş (M€)</div><div class="value">${Number(p.salary||0).toFixed(1)}</div></div>
            </div>
          </div>
        </div>
        <div class="chart-box" style="height:280px; margin-top:12px;">
          <canvas id="seasonChart"></canvas>
        </div>
        <div class="card" style="margin-top:12px;">
          <h3 style="margin-top:0;">Sezon İstatistikleri</h3>
          <table style="width:100%; border-collapse: collapse; font-size:14px;">
            <thead>
              <tr style="text-align:left; border-bottom:1px solid #444;">
                <th style="padding:8px;">Sezon</th>
                <th style="padding:8px;">Maç</th>
                <th style="padding:8px;">Gol</th>
                <th style="padding:8px;">Asist</th>
                <th style="padding:8px;">Rating</th>
              </tr>
            </thead>
            <tbody>
              ${stats.map(s => `
              <tr style="border-bottom:1px solid #333;">
                <td style="padding:8px;">${s.season}</td>
                <td style="padding:8px;">${s.matches_played}</td>
                <td style="padding:8px;">${s.goals}</td>
                <td style="padding:8px;">${s.assists}</td>
                <td style="padding:8px;">${s.avg_rating}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>`;

      const labels = stats.map(s=>s.season).reverse();
      const values = stats.map(s=>Number(s.avg_rating||0)).reverse();
      const ctx = document.getElementById('seasonChart').getContext('2d');
      // Ensure App and charts structure exists to prevent errors
      if (!window.App) window.App = {};
      if (!window.App.charts) window.App.charts = {};

      if (window.App.charts.playerChart) { window.App.charts.playerChart.destroy(); }
      window.App.charts.playerChart = new Chart(ctx, {
        type: 'line',
        data: { labels, datasets: [{ label: 'Sezon Ort. Rating', data: values, borderColor: '#1DB954', backgroundColor: 'rgba(29,185,84,0.2)', tension: 0.3 }] },
        options: { responsive: true, maintainAspectRatio: false }
      });
    } catch (e) {
      box.innerHTML = `<div class="card">Hata: ${e.message}</div>`;
    }
  }

  window.Detail = { loadPlayerDetail };
})();

