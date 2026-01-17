(function(){
  let _teamId = 1;
  let _allRows = [];
  let _filteredRows = [];
  let _currentTeamInfo = null;

  // 3-4-3 Formation
  const formation343 = [
    { role: 'GK', x: 50, y: 88 },
    { role: 'DF', x: 20, y: 70 }, { role: 'DF', x: 50, y: 70 }, { role: 'DF', x: 80, y: 70 },
    { role: 'MF', x: 10, y: 45 }, { role: 'MF', x: 37, y: 45 }, { role: 'MF', x: 63, y: 45 }, { role: 'MF', x: 90, y: 45 },
    { role: 'FW', x: 20, y: 15 }, { role: 'FW', x: 50, y: 12 }, { role: 'FW', x: 80, y: 15 }
  ];

  function processDataAndRender() {
    // No complex filters for now, just show all
    _filteredRows = _allRows; 
    renderSquadView();
  }

  function renderSquadView() {
    const container = document.getElementById('squad-view-mount');
    if (!container) return;

    let starters = _filteredRows.filter(p => p.role === 'first_eleven');
    let reserves = _filteredRows.filter(p => p.role !== 'first_eleven');

    // Simple Sort by Rating for reserves
    reserves.sort((a, b) => b.rating - a.rating);

    // Determine Manager Name
    const managerName = _currentTeamInfo ? _currentTeamInfo.manager : (window.App.currentUser ? window.App.currentUser.manager_name : 'Teknik Direktör');

    // HTML Structure
    container.innerHTML = `
      <div class="squad-layout" style="display:flex; gap:20px; height:100%; padding:20px;">
        <!-- LEFT: Reserves & Manager -->
        <div class="squad-sidebar" style="width:320px; background:white; border-radius:12px; padding:20px; overflow-y:auto; box-shadow:0 2px 8px rgba(0,0,0,0.05); display:flex; flex-direction:column;">
          <h3 style="margin-top:0; margin-bottom:15px; color:#333;">Yedekler (${reserves.length})</h3>
          <div class="reserves-list" style="flex:1; overflow-y:auto;">
            ${reserves.length === 0 ? '<div style="color:#999; font-style:italic;">Sonuç bulunamadı</div>' : ''}
            ${reserves.map(p => `
              <div class="player-card" onclick="window.DataAPI.openPlayerDetails(${p.id})" style="margin-bottom:10px; display:flex; align-items:center; gap:10px; padding:10px; border:1px solid #eee; border-radius:8px; cursor:pointer;">
                 <img class="icon" src="./assets/icons/user.svg" alt="${p.name}" style="width:40px; height:40px; border-radius:50%; background:#f5f5f5;"/>
                 <div>
                   <div class="name" style="font-size:14px; font-weight:600;">${p.name}</div>
                   <div class="meta" style="font-size:12px; color:#666; display:flex; gap:5px;">
                      <span class="badge" style="background:#eee; padding:2px 6px; border-radius:4px;">${p.position}</span>
                      <span class="badge" style="background:#eee; padding:2px 6px; border-radius:4px;">${p.rating}</span>
                   </div>
                 </div>
              </div>
            `).join('')}
          </div>

          <div style="margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px;">
             <h3 style="margin-bottom:15px; color:#333;">Teknik Direktör</h3>
             <div class="player-card" style="cursor:default; border-color:#1DB954; display:flex; align-items:center; gap:10px; padding:10px; border:1px solid #1DB954; border-radius:8px;">
                 <img class="icon" src="./assets/icons/user.svg" alt="Manager" style="background:#e8f5e9; width:40px; height:40px; border-radius:50%;"/>
                 <div>
                   <div class="name" style="font-weight:600;">${managerName}</div>
                   <div class="meta"><span class="badge" style="background:#1DB954; color:white; padding:2px 6px; border-radius:4px;">Manager</span></div>
                 </div>
             </div>
          </div>
        </div>

        <!-- RIGHT: Pitch -->
        <div class="squad-pitch" style="flex:1; background-color:#4CAF50; border-radius:12px; position:relative; border:4px solid white; overflow:hidden;">
           <!-- Pitch Lines (Simple CSS drawing) -->
           <div style="position:absolute; top:50%; left:0; width:100%; height:2px; background:rgba(255,255,255,0.6);"></div>
           <div style="position:absolute; top:50%; left:50%; width:120px; height:120px; transform:translate(-50%,-50%); border:2px solid rgba(255,255,255,0.6); border-radius:50%;"></div>
           
           ${renderPitchPlayers()}
        </div>
      </div>
    `;
  }

  function renderPitchPlayers() {
    const allStarters = _allRows.filter(p => p.role === 'first_eleven').slice(0, 11);
    
    return allStarters.map((p, i) => {
      const pos = formation343[i] || { x: 50, y: 50 };
      return `
        <div class="pitch-player" style="position:absolute; left:${pos.x}%; top:${pos.y}%; transform:translate(-50%, -50%); z-index:10; cursor:pointer;" onclick="window.DataAPI.openPlayerDetails(${p.id}, '${p.name.replace(/'/g, "\\'")}')">
           <div class="player-card" style="padding: 8px; gap: 8px; width: 140px; background:white; border-radius:8px; display:flex; align-items:center; box-shadow: 0 4px 15px rgba(0,0,0,0.3);">
              <img class="icon" src="./assets/icons/user.svg" alt="${p.name}" style="width:32px; height:32px; border-radius:50%; background:#f5f5f5;"/>
              <div style="overflow:hidden;">
                <div class="name" style="font-size:12px; font-weight:600; white-space:nowrap; text-overflow:ellipsis;">${p.name}</div>
                <div class="meta" style="font-size:10px; color:#666;">
                   <span class="badge">${p.position}</span>
                   <span class="badge">${p.rating}</span>
                </div>
              </div>
           </div>
        </div>
      `;
    }).join('');
  }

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

  async function load(teamId) {
    // Determine Team ID
    if (!teamId && window.App.currentUser && window.App.currentUser.team_preference) {
        teamId = TEAM_MAPPING[window.App.currentUser.team_preference];
    }
    
    _teamId = Number(teamId || 1);
    
    try {
      // Fetch Team Info first
      const teamRes = await window.apiRequest(`/api/teams/${_teamId}`);
      if (teamRes && teamRes.success) {
          _currentTeamInfo = teamRes.data;
      }
    } catch (e) {
      console.warn("Team API failed, using fallback:", e);
      // Fallback if needed, though manager name has its own fallback
    }

    try {
      const list = await window.apiRequest(`/api/squad?team_id=${_teamId}`);
      _allRows = list.data || [];
      if (_allRows.length === 0) throw new Error("Empty squad");

      // Update Global State for other pages
      window.App.kadro = {
          starters: _allRows.filter(p => p.role === 'first_eleven'),
          bench: _allRows.filter(p => p.role !== 'first_eleven'),
          all: _allRows
      };
      // Persist to localStorage for page refreshes
      localStorage.setItem('kadro', JSON.stringify(window.App.kadro));

    } catch (e) {
      // Mock Data Fallback
      console.warn("Squad API failed, using fallback:", e);
      const players = window.DataAPI ? window.DataAPI.getPlayers() : [];
      
      // Fallback: If teamId matches specific teams, try to filter differently or just default
      // Note: Frontend mock data might not have team_id, so we rely on ID ranges or similar if possible.
      // For now, we keep the default fallback but we could improve it if we had team info in frontend data.
      const fbPlayers = players.filter(p => p.id <= 17);
      _allRows = fbPlayers.map(p => ({
        ...p,
        role: p.id <= 11 ? 'first_eleven' : 'reserve'
      }));
    }

    processDataAndRender();
  }

  function init(params) {
    let container = document.getElementById('squadContainer');
    
    // Ensure Base Container exists
    if (!container) {
       const app = document.getElementById('app-view');
       if (app) {
         app.innerHTML = `
            <div id="squadContainer" style="height:100%;">
                <div id="squad-view-mount" style="height:100%;"></div>
            </div>
         `;
       }
    } else {
       container.innerHTML = `
          <div id="squad-view-mount" style="height:100%;"></div>
       `;
    }

    load(params?.id);
  }

  window.Squad = { init, load };
})();