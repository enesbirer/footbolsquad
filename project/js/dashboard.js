(function(){
  // --- INJECT CUSTOM CSS FOR DASHBOARD PAGE ---
  const styleId = 'dashboard-page-custom-styles';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .dashboard-page {
        padding: 30px;
        max-width: 1400px;
        margin: 0 auto;
      }

      /* TOOLBAR STYLES */
      .toolbar-container {
        margin-bottom: 30px;
        position: relative;
        z-index: 100;
      }

      .toolbar-icons {
        display: flex;
        gap: 15px;
        margin-bottom: 10px;
      }

      .tool-icon-btn {
        width: 50px;
        height: 50px;
        background: white;
        border: 1px solid #e0e0e0;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s ease;
        box-shadow: 0 2px 5px rgba(0,0,0,0.05);
      }

      .tool-icon-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 10px rgba(0,0,0,0.1);
        border-color: #1DB954;
      }

      .tool-icon-btn.active {
        background: #1DB954;
        border-color: #1DB954;
        color: white;
      }
      
      .tool-icon-btn.active svg {
        fill: white;
        stroke: white;
      }

      /* PANEL STYLES */
      .tool-panel {
        background: white;
        border: 1px solid #eef2f5;
        border-radius: 30px; /* Soft border match team page */
        padding: 30px;
        box-shadow: 0 20px 40px rgba(0,0,0,0.08);
        position: absolute;
        top: 70px;
        left: 0;
        width: 400px;
        display: none; /* Hidden by default */
        z-index: 1000;
        transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
      }

      .tool-panel.open {
        display: block;
        animation: slideDown 0.3s ease-out;
      }

      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .panel-content {
        margin-bottom: 20px;
      }

      .panel-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        border-top: 1px solid #eee;
        padding-top: 15px;
      }

      .btn-panel {
        padding: 8px 16px;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        font-size: 14px;
        border: none;
        transition: background 0.2s;
      }

      .btn-clear {
        background: #f5f5f5;
        color: #666;
      }
      .btn-clear:hover { background: #e0e0e0; }

      .btn-apply {
        background: #1DB954;
        color: white;
      }
      .btn-apply:hover { background: #1ed760; }

      /* FORM ELEMENTS */
      .form-group {
        margin-bottom: 15px;
      }
      .form-label {
        display: block;
        margin-bottom: 8px;
        font-weight: 600;
        color: #444;
        font-size: 14px;
      }
      .form-input {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 8px;
        box-sizing: border-box;
      }
      .form-input:focus {
        border-color: #1DB954;
        outline: none;
      }

      .radio-group, .checkbox-group {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      
      .radio-item, .checkbox-item {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        font-size: 14px;
        color: #555;
      }

      /* ACTION BUTTONS */
      .action-buttons-container {
        margin-top: 40px;
        padding-top: 30px;
        border-top: 2px solid #eee;
        display: flex;
        justify-content: center;
        gap: 20px;
      }

      .action-btn {
        padding: 14px 32px;
        border: none;
        border-radius: 12px;
        font-weight: 600;
        font-size: 16px;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      }

      .action-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(0,0,0,0.15);
      }

      .action-btn-add {
        background: linear-gradient(135deg, #1DB954 0%, #1ed760 100%);
        color: white;
      }

      .action-btn-add:hover {
        background: linear-gradient(135deg, #1ed760 0%, #1DB954 100%);
      }

      .action-btn-delete {
        background: linear-gradient(135deg, #dc3545 0%, #e85d75 100%);
        color: white;
      }

      .action-btn-delete:hover {
        background: linear-gradient(135deg, #e85d75 0%, #dc3545 100%);
      }

      /* MODAL */
      .modal-overlay {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.6);
        z-index: 10000;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(4px);
      }

      .modal-overlay.active {
        display: flex;
      }

      .modal-container {
        background: white;
        border-radius: 24px;
        padding: 40px;
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        animation: modalSlideIn 0.3s ease-out;
      }

      @keyframes modalSlideIn {
        from {
          opacity: 0;
          transform: translateY(-20px) scale(0.95);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .modal-header {
        margin-bottom: 30px;
        border-bottom: 2px solid #f0f0f0;
        padding-bottom: 20px;
      }

      .modal-header h2 {
        margin: 0;
        font-size: 28px;
        color: #333;
        font-weight: 700;
      }

      .modal-header .close-btn {
        float: right;
        background: none;
        border: none;
        font-size: 28px;
        color: #999;
        cursor: pointer;
        padding: 0;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all 0.2s;
      }

      .modal-header .close-btn:hover {
        background: #f5f5f5;
        color: #333;
      }

      .modal-body {
        margin-bottom: 30px;
      }

      .modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 12px;
        padding-top: 20px;
        border-top: 2px solid #f0f0f0;
      }

      .modal-btn {
        padding: 12px 24px;
        border: none;
        border-radius: 10px;
        font-weight: 600;
        font-size: 15px;
        cursor: pointer;
        transition: all 0.2s;
      }

      .modal-btn-cancel {
        background: #f5f5f5;
        color: #666;
      }

      .modal-btn-cancel:hover {
        background: #e0e0e0;
      }

      .modal-btn-submit {
        background: #1DB954;
        color: white;
      }

      .modal-btn-submit:hover {
        background: #1ed760;
      }

      .modal-btn-delete {
        background: #dc3545;
        color: white;
      }

      .modal-btn-delete:hover {
        background: #c82333;
      }

      .form-select {
        width: 100%;
        padding: 12px;
        border: 2px solid #ddd;
        border-radius: 10px;
        font-size: 15px;
        background: white;
        box-sizing: border-box;
        transition: border-color 0.2s;
      }

      .form-select:focus {
        border-color: #1DB954;
        outline: none;
      }

      .form-input-number {
        width: 100%;
        padding: 12px;
        border: 2px solid #ddd;
        border-radius: 10px;
        font-size: 15px;
        box-sizing: border-box;
        transition: border-color 0.2s;
      }

      .form-input-number:focus {
        border-color: #1DB954;
        outline: none;
      }

      /* Delete Player Preview Card */
      .delete-preview-container {
        margin-top: 20px;
        padding: 20px;
        background: #f9f9f9;
        border-radius: 16px;
        border: 2px solid #fee2e2;
      }

      .delete-preview-title {
        font-size: 14px;
        font-weight: 600;
        color: #991b1b;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .delete-preview-card {
        background: white;
        border: 2px solid #dc3545;
        border-radius: 12px;
        padding: 20px;
        display: flex;
        gap: 20px;
        align-items: center;
        box-shadow: 0 4px 12px rgba(220, 53, 69, 0.15);
      }

      .delete-preview-card .icon {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background-color: #fee2e2;
        padding: 5px;
        flex-shrink: 0;
      }

      .delete-preview-card .name {
        font-weight: 700;
        font-size: 1.2em;
        color: #333;
        margin-bottom: 8px;
      }

      .delete-preview-card .meta {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }

      .delete-preview-card .badge {
        background: #fee2e2;
        padding: 4px 12px;
        border-radius: 12px;
        font-weight: 600;
        color: #991b1b;
      }

      .delete-player-not-found {
        margin-top: 20px;
        padding: 15px;
        background: #fff3cd;
        border: 2px solid #ffc107;
        border-radius: 12px;
        color: #856404;
        text-align: center;
        font-size: 14px;
      }

      .delete-player-loading {
        margin-top: 20px;
        padding: 15px;
        text-align: center;
        color: #666;
        font-size: 14px;
      }
    `;
    document.head.appendChild(style);
  }

  // --- ICONS (Inline SVG) ---
  const Icons = {
    search: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    filter: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>`,
    sort:   `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>` 
  };

  // --- STATE MANAGEMENT ---
  if (!window.DashboardState) {
    window.DashboardState = {
      activeTab: null,
      appliedFilters: {
        search: '',
        positions: [],
        minRating: 0,
        sortBy: 'default'
      },
      pendingFilters: {} 
    };
  }

  let _debounceTimer = null;
  let _loadingCtrl = null;

  function toggleTab(tabName) {
    const state = window.DashboardState;
    if (state.activeTab === tabName) {
      state.activeTab = null;
    } else {
      if (state.activeTab === null) {
        state.pendingFilters = JSON.parse(JSON.stringify(state.appliedFilters));
      }
      state.activeTab = tabName;
    }
    renderToolbar();
  }

  function applyFilters() {
    const state = window.DashboardState;
    state.appliedFilters = JSON.parse(JSON.stringify(state.pendingFilters));
    state.activeTab = null;
    renderToolbar();
    loadPlayers(); // Reload with new filters
  }

  function clearFilters() {
    const state = window.DashboardState;
    state.pendingFilters = {
      search: '',
      positions: [],
      minRating: 0,
      sortBy: 'default'
    };
    renderPanelContent(); 
  }

  function updatePending(key, value) {
    window.DashboardState.pendingFilters[key] = value;
  }

  function updatePendingArray(key, value, checked) {
    let arr = window.DashboardState.pendingFilters[key] || [];
    if (checked) {
      if (!arr.includes(value)) arr.push(value);
    } else {
      arr = arr.filter(item => item !== value);
    }
    window.DashboardState.pendingFilters[key] = arr;
  }

  function renderToolbar() {
    const container = document.getElementById('toolbar-mount');
    if (!container) return;

    const s = window.DashboardState;
    const isActive = (tab) => s.activeTab === tab ? 'active' : '';

    container.innerHTML = `
      <div class="toolbar-icons">
        <div class="tool-icon-btn ${isActive('search')}" onclick="window.Dashboard.toggleTab('search')">
          ${Icons.search}
        </div>
        <div class="tool-icon-btn ${isActive('filter')}" onclick="window.Dashboard.toggleTab('filter')">
          ${Icons.filter}
        </div>
        <div class="tool-icon-btn ${isActive('sort')}" onclick="window.Dashboard.toggleTab('sort')">
          ${Icons.sort}
        </div>
      </div>
      
      <div class="tool-panel ${s.activeTab ? 'open' : ''}">
        <div id="panel-inner-content" class="panel-content">
          <!-- Content injected by renderPanelContent -->
        </div>
        <div class="panel-actions">
          <button class="btn-panel btn-clear" onclick="window.Dashboard.clearFilters()">Temizle</button>
          <button class="btn-panel btn-apply" onclick="window.Dashboard.applyFilters()">Uygula</button>
        </div>
      </div>
    `;

    if (s.activeTab) {
      renderPanelContent();
    }
  }

  function renderPanelContent() {
    const container = document.getElementById('panel-inner-content');
    if (!container) return;

    const s = window.DashboardState;
    const p = s.pendingFilters;

    let html = '';

    if (s.activeTab === 'search') {
      html = `
        <div class="form-group">
          <label class="form-label">Oyuncu Ara</label>
          <input type="text" class="form-input" placeholder="İsim giriniz..." 
            value="${p.search}" 
            oninput="window.Dashboard.updatePending('search', this.value)">
        </div>
      `;
    } else if (s.activeTab === 'filter') {
      const positions = ['GK', 'DF', 'MF', 'FW'];
      html = `
        <div class="form-group">
          <label class="form-label">Pozisyon</label>
          <div class="checkbox-group">
            ${positions.map(pos => `
              <label class="checkbox-item">
                <input type="checkbox" 
                  ${p.positions.includes(pos) ? 'checked' : ''} 
                  onchange="window.Dashboard.updatePendingArray('positions', '${pos}', this.checked)">
                ${pos}
              </label>
            `).join('')}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Minimum Reyting: <span id="rating-val">${p.minRating}</span></label>
          <input type="range" min="0" max="99" value="${p.minRating}" style="width:100%"
            oninput="document.getElementById('rating-val').innerText = this.value; window.Dashboard.updatePending('minRating', Number(this.value))">
        </div>
      `;
    } else if (s.activeTab === 'sort') {
      const sorts = [
        { val: 'default', label: 'Varsayılan' },
        { val: 'rating_desc', label: 'Reyting (Yüksek > Düşük)' },
        { val: 'rating_asc', label: 'Reyting (Düşük > Yüksek)' },
        { val: 'age_desc', label: 'Yaş (Büyük > Küçük)' },
        { val: 'age_asc', label: 'Yaş (Küçük > Büyük)' }
      ];
      html = `
        <div class="form-group">
          <label class="form-label">Sıralama Ölçütü</label>
          <div class="radio-group">
            ${sorts.map(opt => `
              <label class="radio-item">
                <input type="radio" name="sort_opt" value="${opt.val}"
                  ${p.sortBy === opt.val ? 'checked' : ''}
                  onchange="window.Dashboard.updatePending('sortBy', this.value)">
                ${opt.label}
              </label>
            `).join('')}
          </div>
        </div>
      `;
    }

    container.innerHTML = html;
  }

  async function loadPlayers() {
    const container = document.getElementById('playerCards');
    if (!container) return;
    container.innerHTML = '<div class="card">Yükleniyor...</div>';
    
    try {
      const filters = window.DashboardState.appliedFilters;
      
      const qs = new URLSearchParams();
      if (filters.search) qs.set('search', filters.search);
      // API expects single position usually, but we have array. We'll handle this.
      // If API supports multiple, great. If not, we might need to filter client side or loop.
      // Assuming existing API: `position` param. 
      // Let's pass the first one or 'ALL'. Or better:
      // Since the API call in `dashboard.js` was simple, let's just fetch all and FILTER CLIENT SIDE for advanced filters like multi-position.
      // Or construct a complex query.
      // Given the user wants "visual" filtering, client-side for this dataset size is likely fine and smoother.
      // But let's try to use API params where they map directly.
      
      if (filters.positions.length === 1) qs.set('position', filters.positions[0]);
      if (filters.minRating > 0) qs.set('min_rating', filters.filters.minRating);
      
      // Sorting
      // API expects: order_by = rating | salary | goals
      // And sort = rating_desc etc.
      if (filters.sortBy !== 'default') {
        qs.set('sort', filters.sortBy);
        // Extract field
        if (filters.sortBy.includes('rating')) qs.set('order_by', 'rating');
        if (filters.sortBy.includes('age')) qs.set('order_by', 'age'); // API might not support age sort, but let's try or client sort.
      } else {
        qs.set('order_by', 'rating');
        qs.set('sort', 'rating_desc');
      }

      if (_loadingCtrl) { try { _loadingCtrl.abort(); } catch {} }
      _loadingCtrl = new AbortController();
      
      // We will fetch more loosely and filter strictly on client to match UI exactly
      // Especially for multi-select positions which standard API might not handle
      const json = await window.apiRequest(`/api/players`, { signal: _loadingCtrl.signal });
      let players = json.data || [];
      
      // CLIENT SIDE FILTERING (To match strict UI rules)
      if (filters.search) {
        const s = filters.search.toLowerCase();
        players = players.filter(p => p.name.toLowerCase().includes(s));
      }
      if (filters.positions.length > 0) {
        players = players.filter(p => filters.positions.includes(p.position));
      }
      if (filters.minRating > 0) {
        players = players.filter(p => p.rating >= filters.minRating);
      }
      
      // Client Side Sorting (to be sure)
      if (filters.sortBy === 'rating_desc') players.sort((a,b) => b.rating - a.rating);
      if (filters.sortBy === 'rating_asc') players.sort((a,b) => a.rating - b.rating);
      if (filters.sortBy === 'age_desc') players.sort((a,b) => b.age - a.age);
      if (filters.sortBy === 'age_asc') players.sort((a,b) => a.age - b.age);

      if (!players.length) { container.innerHTML = '<div class="card">Sonuç bulunamadı</div>'; return; }
      
      container.innerHTML = players.map(p => `
        <article class="player-card" data-id="${p.id}" onclick="window.DataAPI.openPlayerDetails(${p.id}, '${p.name.replace(/'/g, "\\'")}')">
          <img class="icon" src="./assets/icons/user.svg" alt="${p.name}" />
          <div>
            <div class="name">${p.name}</div>
            <div class="meta">
              <span class="badge">R: ${p.rating}</span>
              <span class="badge">${p.position}</span>
              <span class="badge">Yaş: ${p.age}</span>
            </div>
          </div>
        </article>
      `).join('');

      bindCardEvents();
    } catch (e) {
      console.warn('Dashboard: API Error', e);
      container.innerHTML = `<div class="card">Hata: ${e.message}</div>`;
    }
  }

  function init() {
    const app = document.getElementById('app-view');
    // We need to inject our structure into app-view or find the existing dashboard container
    // The router likely clears app-view and calls init.
    // So we build the whole dashboard layout here.
    
    app.innerHTML = `
      <div class="dashboard-page">
         <div id="toolbar-mount" class="toolbar-container"></div>
         
         <!-- Player Grid -->
         <div id="playerCards" class="player-grid">
           <!-- Players injected here -->
         </div>
         
         <!-- Action Buttons -->
         <div class="action-buttons-container">
           <button class="action-btn action-btn-add" onclick="window.Dashboard.showAddPlayerModal()">
             <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
               <line x1="12" y1="5" x2="12" y2="19"></line>
               <line x1="5" y1="12" x2="19" y2="12"></line>
             </svg>
             Oyuncu Ekle
           </button>
           <button class="action-btn action-btn-delete" onclick="window.Dashboard.showDeletePlayerModal()">
             <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
               <polyline points="3 6 5 6 21 6"></polyline>
               <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
             </svg>
             Oyuncu Sil
           </button>
         </div>
      </div>
      
      <!-- Add Player Modal -->
      <div id="addPlayerModal" class="modal-overlay" onclick="if(event.target === this) window.Dashboard.closeAddPlayerModal()">
        <div class="modal-container" onclick="event.stopPropagation()">
          <div class="modal-header">
            <h2>Yeni Oyuncu Ekle</h2>
            <button class="close-btn" onclick="window.Dashboard.closeAddPlayerModal()">&times;</button>
          </div>
          <div class="modal-body">
            <form id="addPlayerForm" onsubmit="window.Dashboard.submitAddPlayer(event)">
              <div class="form-group">
                <label class="form-label">İsim *</label>
                <input type="text" class="form-input" name="name" required minlength="2" placeholder="Oyuncu adı">
              </div>
              <div class="form-group">
                <label class="form-label">Yaş *</label>
                <input type="number" class="form-input-number" name="age" required min="15" max="50" placeholder="15-50">
              </div>
              <div class="form-group">
                <label class="form-label">Pozisyon *</label>
                <select class="form-select" name="position" required>
                  <option value="">Seçiniz</option>
                  <option value="GK">GK (Kaleci)</option>
                  <option value="DF">DF (Defans)</option>
                  <option value="MF">MF (Orta Saha)</option>
                  <option value="FW">FW (Forvet)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Reyting *</label>
                <input type="number" class="form-input-number" name="rating" required min="0" max="99" step="0.01" placeholder="0-99">
              </div>
              <div class="form-group">
                <label class="form-label">Maaş *</label>
                <input type="number" class="form-input-number" name="salary" required min="0" step="0.01" placeholder="Maaş (TL)">
              </div>
              <div class="form-group">
                <label class="form-label">Sakatlık Sayısı</label>
                <input type="number" class="form-input-number" name="injury_count" min="0" value="0">
              </div>
              <div class="form-group">
                <label class="form-label">Kaçırılan Maçlar</label>
                <input type="number" class="form-input-number" name="missed_matches" min="0" value="0">
              </div>
              <div class="modal-actions">
                <button type="button" class="modal-btn modal-btn-cancel" onclick="window.Dashboard.closeAddPlayerModal()">İptal</button>
                <button type="submit" class="modal-btn modal-btn-submit">Kaydet</button>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      <!-- Delete Player Modal -->
      <div id="deletePlayerModal" class="modal-overlay" onclick="if(event.target === this) window.Dashboard.closeDeletePlayerModal()">
        <div class="modal-container" onclick="event.stopPropagation()">
          <div class="modal-header">
            <h2>Oyuncu Sil</h2>
            <button class="close-btn" onclick="window.Dashboard.closeDeletePlayerModal()">&times;</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">Oyuncu İsmi *</label>
              <input type="text" class="form-input" id="deletePlayerName" placeholder="Silinecek oyuncunun ismini girin" 
                oninput="window.Dashboard.searchPlayerForDelete(this.value)">
              <p style="margin-top: 8px; font-size: 13px; color: #666;">⚠️ Dikkat: Bu işlem geri alınamaz!</p>
            </div>
            
            <!-- Player Preview Container -->
            <div id="deletePlayerPreview"></div>
            
            <div class="modal-actions">
              <button type="button" class="modal-btn modal-btn-cancel" onclick="window.Dashboard.closeDeletePlayerModal()">İptal</button>
              <button type="button" class="modal-btn modal-btn-delete" id="deletePlayerBtn" onclick="window.Dashboard.deletePlayer()" disabled>Sil</button>
            </div>
          </div>
        </div>
      </div>
    `;

    renderToolbar();
    loadPlayers();
  }

  // --- CRUD & Utils (Preserving essential functionality if needed, but hiding old UI triggers) ---
  function reloadCrudSelect() {} 
  function bindCrud() {}
  function bindCardEvents() {
     // ... (Same as before)
  }

  // --- Add Player Modal Functions ---
  function showAddPlayerModal() {
    const modal = document.getElementById('addPlayerModal');
    if (modal) {
      modal.classList.add('active');
      // Reset form
      const form = document.getElementById('addPlayerForm');
      if (form) form.reset();
    }
  }

  function closeAddPlayerModal() {
    const modal = document.getElementById('addPlayerModal');
    if (modal) {
      modal.classList.remove('active');
    }
  }

  async function submitAddPlayer(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const playerData = {
      name: formData.get('name'),
      age: parseInt(formData.get('age')),
      position: formData.get('position'),
      rating: parseFloat(formData.get('rating')),
      salary: parseFloat(formData.get('salary')),
      injury_count: parseInt(formData.get('injury_count') || '0'),
      missed_matches: parseInt(formData.get('missed_matches') || '0')
    };

    try {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Kaydediliyor...';

      await window.apiRequest('/api/player', {
        method: 'POST',
        body: JSON.stringify(playerData)
      });

      submitBtn.textContent = 'Kaydedildi!';
      setTimeout(() => {
        closeAddPlayerModal();
        loadPlayers(); // Reload players list
      }, 500);
    } catch (error) {
      alert('Hata: ' + error.message);
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Kaydet';
    }
  }

  // --- Delete Player Modal Functions ---
  let _selectedPlayerForDelete = null;

  function showDeletePlayerModal() {
    const modal = document.getElementById('deletePlayerModal');
    if (modal) {
      modal.classList.add('active');
      // Reset input and preview
      const input = document.getElementById('deletePlayerName');
      const preview = document.getElementById('deletePlayerPreview');
      const deleteBtn = document.getElementById('deletePlayerBtn');
      if (input) input.value = '';
      if (preview) preview.innerHTML = '';
      if (deleteBtn) deleteBtn.disabled = true;
      _selectedPlayerForDelete = null;
    }
  }

  function closeDeletePlayerModal() {
    const modal = document.getElementById('deletePlayerModal');
    if (modal) {
      modal.classList.remove('active');
      _selectedPlayerForDelete = null;
    }
  }

  async function searchPlayerForDelete(playerName) {
    const preview = document.getElementById('deletePlayerPreview');
    const deleteBtn = document.getElementById('deletePlayerBtn');
    
    if (!preview || !deleteBtn) return;

    // Clear previous selection
    _selectedPlayerForDelete = null;
    deleteBtn.disabled = true;

    if (!playerName || playerName.trim().length < 2) {
      preview.innerHTML = '';
      return;
    }

    // Show loading
    preview.innerHTML = '<div class="delete-player-loading">Aranıyor...</div>';

    try {
      // Fetch all players
      const json = await window.apiRequest('/api/players');
      const players = json.data || [];
      
      // Find matching player (case-insensitive, exact match preferred)
      const searchName = playerName.trim().toLowerCase();
      let foundPlayer = players.find(p => p.name.toLowerCase() === searchName);
      
      // If no exact match, find first partial match
      if (!foundPlayer) {
        foundPlayer = players.find(p => p.name.toLowerCase().includes(searchName));
      }

      if (foundPlayer) {
        _selectedPlayerForDelete = foundPlayer;
        deleteBtn.disabled = false;
        
        // Render player card preview
        preview.innerHTML = `
          <div class="delete-preview-container">
            <div class="delete-preview-title">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
              Silinecek Oyuncu
            </div>
            <div class="delete-preview-card">
              <img class="icon" src="./assets/icons/user.svg" alt="${foundPlayer.name}" />
              <div style="flex: 1;">
                <div class="name">${foundPlayer.name}</div>
                <div class="meta">
                  <span class="badge">Reyting: ${foundPlayer.rating}</span>
                  <span class="badge">${foundPlayer.position}</span>
                  <span class="badge">Yaş: ${foundPlayer.age}</span>
                  ${foundPlayer.salary ? `<span class="badge">Maaş: ${(foundPlayer.salary / 1000000).toFixed(1)}M₺</span>` : ''}
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        preview.innerHTML = `
          <div class="delete-player-not-found">
            <strong>Oyuncu bulunamadı!</strong><br>
            Lütfen oyuncu ismini kontrol edin.
          </div>
        `;
      }
    } catch (error) {
      preview.innerHTML = `
        <div class="delete-player-not-found">
          <strong>Hata:</strong> ${error.message}
        </div>
      `;
    }
  }

  async function deletePlayer() {
    if (!_selectedPlayerForDelete) {
      alert('Lütfen önce bir oyuncu arayın!');
      return;
    }

    const playerId = _selectedPlayerForDelete.id;
    const playerName = _selectedPlayerForDelete.name;

    // Confirmation
    if (!confirm(`${playerName} (ID: ${playerId}) silinecek. Emin misiniz?`)) {
      return;
    }

    const deleteBtn = document.getElementById('deletePlayerBtn');
    if (deleteBtn) {
      deleteBtn.disabled = true;
      deleteBtn.textContent = 'Siliniyor...';
    }

    try {
      await window.apiRequest(`/api/player/${playerId}`, {
        method: 'DELETE'
      });

      alert(`${playerName} başarıyla silindi!`);
      closeDeletePlayerModal();
      loadPlayers(); // Reload players list
    } catch (error) {
      alert('Hata: ' + error.message);
      if (deleteBtn) {
        deleteBtn.disabled = false;
        deleteBtn.textContent = 'Sil';
      }
    }
  }
  
  // Expose
  window.Dashboard = { 
    init, 
    loadPlayers, 
    toggleTab, 
    applyFilters, 
    clearFilters, 
    updatePending, 
    updatePendingArray,
    showAddPlayerModal,
    closeAddPlayerModal,
    submitAddPlayer,
    showDeletePlayerModal,
    closeDeletePlayerModal,
    searchPlayerForDelete,
    deletePlayer
  };
})();