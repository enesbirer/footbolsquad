(function(){
  // --- INJECT CUSTOM CSS FOR TEAM PAGE ONLY ---
  const styleId = 'team-page-custom-styles';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .team-dashboard {
        padding: 30px;
        max-width: 1400px;
        margin: 0 auto;
        font-family: 'Segoe UI', system-ui, sans-serif;
      }
      
      .team-header-title {
        font-size: 36px;
        font-weight: 800;
        color: #1a1a1a;
        margin-bottom: 40px;
        border-bottom: 3px solid #eee;
        padding-bottom: 15px;
      }

      /* Card Container */
      .team-card {
        background: #ffffff;
        border-radius: 30px; /* Soft Border */
        border: 1px solid #eef2f5;
        padding: 40px;
        margin-bottom: 40px;
        display: flex;
        align-items: center;
        gap: 50px;
        transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        position: relative;
        overflow: hidden;
      }

      /* Interactive Effects */
      .team-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(0,0,0,0.08);
        border-color: #1DB954; /* Green Highlight */
      }

      /* Icon Section (Left) */
      .team-icon-wrapper {
        width: 180px; /* Big Icon Container */
        height: 180px;
        background: #f8fafc;
        border-radius: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        border: 1px solid #edf2f7;
      }
      
      .team-icon {
        width: 100px; /* Big Icon */
        height: 100px;
        object-fit: contain;
      }

      /* Content Section (Right) */
      .team-content {
        flex: 1;
      }

      .team-section-title {
        font-size: 32px;
        font-weight: 700;
        color: #2d3748;
        margin: 0 0 30px 0;
        display: flex;
        align-items: center;
        gap: 15px;
      }
      
      .team-section-title::after {
        content: '';
        display: block;
        height: 4px;
        width: 60px;
        background: #1DB954;
        border-radius: 2px;
        margin-top: 5px;
      }

      /* Grid for Data Points */
      .team-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 30px;
      }

      .data-point {
        display: flex;
        flex-direction: column;
      }

      .data-label {
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: #718096;
        font-weight: 600;
        margin-bottom: 8px;
      }

      .data-value {
        font-size: 22px;
        font-weight: 700;
        color: #1a202c;
      }
      
      .data-value.highlight {
        color: #1DB954;
      }

      .data-value.danger {
        color: #e53e3e;
      }

      /* Progress Bar for Stadium */
      .stadium-progress-bg {
        height: 12px;
        background: #edf2f7;
        border-radius: 6px;
        margin-top: 15px;
        overflow: hidden;
      }
      
      .stadium-progress-fill {
        height: 100%;
        background: #1DB954;
        border-radius: 6px;
        transition: width 1s ease;
      }

      @media (max-width: 768px) {
        .team-card {
          flex-direction: column;
          align-items: flex-start;
          gap: 20px;
        }
        .team-icon-wrapper {
          width: 100px;
          height: 100px;
        }
        .team-icon {
          width: 60px;
          height: 60px;
        }
      }
    `;
    document.head.appendChild(style);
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

  async function init({ id }) {
    if (!id && window.App.currentUser && window.App.currentUser.team_preference) {
        id = TEAM_MAPPING[window.App.currentUser.team_preference];
    }
    id = id || 1;

    const app = document.getElementById('app-view');
    app.innerHTML = '<div style="padding:40px; text-align:center; font-size:18px; color:#666;">Veriler yükleniyor...</div>';

    try {
      const t = await window.apiRequest(`/api/team/${id}`);
      const s = await window.apiRequest(`/api/team/stats/${id}`);
      const q = await window.apiRequest(`/api/squad/summary/${id}`);
      
      renderTeamPage(t.data, s.data, q.data);
    } catch (e) {
      console.warn('Team: API Error, using fallback', e);
      // Mock Fallback Data if API fails completely
      const teamName = Object.keys(TEAM_MAPPING).find(key => TEAM_MAPPING[key] === id) || 'Smart Football Squad';
      const team = { id: id, team_name: teamName, stadium_name: 'SFS Arena (Offline)', stadium_capacity: 30000, stadium_fill_rate: 75.0, budget: 15000000, total_team_value: 55000000 };
      const stats = { player_count: 25, average_age: 24.5, average_rating: 7.8, total_salary: 12500000 };
      const summary = { player_count: 25, average_rating: 7.8, average_age: 24.5, total_salary: 12500000 };
      renderTeamPage(team, stats, summary);
    }
  }

  function renderTeamPage(team, stats, summary) {
    const app = document.getElementById('app-view');
    
    // --- MOCK DATA GENERATION (Filling missing DB fields) ---
    // Veritabanından gelen verileri kullan, yoksa mock verileri kullan
    const stadiumData = {
      name: team.stadium_name || 'SFS Arena',
      capacity: team.stadium_capacity || 30000,
      fill_rate: Number(team.stadium_fill_rate || 75),
      built_year: team.built_year || 2011,
      surface: team.surface || 'Hibrit Çim (Son Teknoloji)',
      dimensions: team.dimensions || '105m x 68m (FIFA Std)',
      vip_suites: team.vip_suites || 45,
      parking: team.parking || '3,200 Araç',
      lighting: team.lighting || 'LED (2500 Lux)'
    };

    const financeData = {
      market_value: team.total_team_value || 55000000,
      budget: team.budget || 15000000,
      salary_total: team.total_salary_expense || stats.total_salary || 12500000,
      budget_gap: team.budget_gap || 2500000,
      main_sponsor: team.main_sponsor || 'Global Tech',
      kit_sponsor: team.kit_sponsor || 'SportFit',
      broadcast_income: team.broadcast_income || 8500000,
      matchday_income: team.matchday_income || 4200000,
      merch_income: team.merch_income || 2100000,
      debt: team.debt || 12000000
    };

    const squadData = {
      count: summary.player_count || 25,
      avg_age: summary.average_age || 24.5,
      avg_rating: summary.average_rating || 7.8,
      foreigners: team.foreigners || 12,
      national_players: team.national_players || 6,
      academy: team.academy || 4,
      avg_contract: team.avg_contract || '2.5 Yıl',
      injured: team.injured || 3,
      suspended: team.suspended || 1
    };

    // Format helpers
    const fmtMoney = (val) => '$' + (Number(val)||0).toLocaleString('en-US');
    const fmtNum = (val) => (Number(val)||0).toLocaleString('tr-TR');

    app.innerHTML = `
      <div class="team-dashboard">
        <h1 class="team-header-title">${team.team_name || 'Takım Detayları'}</h1>
        
        <!-- STADIUM SECTION -->
        <div class="team-card">
          <div class="team-icon-wrapper">
             <img src="./assets/icons/stadium.svg" alt="Stadium" class="team-icon">
          </div>
          <div class="team-content">
             <div class="team-section-title">Stadyum Bilgileri</div>
             <div class="team-grid">
                <div class="data-point">
                   <span class="data-label">Stadyum İsmi</span>
                   <span class="data-value highlight">${stadiumData.name}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Kapasite</span>
                   <span class="data-value">${fmtNum(stadiumData.capacity)}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">İnşa Yılı</span>
                   <span class="data-value">${stadiumData.built_year}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Zemin Türü</span>
                   <span class="data-value">${stadiumData.surface}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Saha Boyutları</span>
                   <span class="data-value">${stadiumData.dimensions}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">VIP Loca</span>
                   <span class="data-value">${stadiumData.vip_suites} Adet</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Otopark</span>
                   <span class="data-value">${stadiumData.parking}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Işıklandırma</span>
                   <span class="data-value">${stadiumData.lighting}</span>
                </div>
             </div>
             
             <!-- Fill Rate Visualization -->
             <div style="margin-top: 25px;">
               <div style="display:flex; justify-content:space-between; margin-bottom:5px; font-weight:600; color:#555;">
                  <span>Doluluk Oranı</span>
                  <span>%${stadiumData.fill_rate}</span>
               </div>
               <div class="stadium-progress-bg">
                  <div class="stadium-progress-fill" style="width: ${stadiumData.fill_rate}%"></div>
               </div>
             </div>
          </div>
        </div>

        <!-- FINANCE SECTION -->
        <div class="team-card">
          <div class="team-icon-wrapper">
             <img src="./assets/icons/transfer.svg" alt="Finance" class="team-icon">
          </div>
          <div class="team-content">
             <div class="team-section-title">Finansal Rapor</div>
             <div class="team-grid">
                <div class="data-point">
                   <span class="data-label">Ana Sponsor</span>
                   <span class="data-value highlight">${financeData.main_sponsor}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Forma Sponsoru</span>
                   <span class="data-value">${financeData.kit_sponsor}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Piyasa Değeri</span>
                   <span class="data-value">${fmtMoney(financeData.market_value)}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Bütçe</span>
                   <span class="data-value">${fmtMoney(financeData.budget)}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Yayın Geliri</span>
                   <span class="data-value highlight">${fmtMoney(financeData.broadcast_income)}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Maç Günü Geliri</span>
                   <span class="data-value">${fmtMoney(financeData.matchday_income)}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Ürün Satışı</span>
                   <span class="data-value">${fmtMoney(financeData.merch_income)}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Toplam Borç</span>
                   <span class="data-value danger">${fmtMoney(financeData.debt)}</span>
                </div>
             </div>
          </div>
        </div>

        <!-- SQUAD SECTION -->
        <div class="team-card">
          <div class="team-icon-wrapper">
             <img src="./assets/icons/squad.svg" alt="Squad" class="team-icon">
          </div>
          <div class="team-content">
             <div class="team-section-title">Kadro İstatistikleri</div>
             <div class="team-grid">
                <div class="data-point">
                   <span class="data-label">Oyuncu Sayısı</span>
                   <span class="data-value">${squadData.count}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Yaş Ortalaması</span>
                   <span class="data-value">${Number(squadData.avg_age).toFixed(1)}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Genel Reyting</span>
                   <span class="data-value highlight">${Number(squadData.avg_rating).toFixed(1)}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Yabancı Oyuncular</span>
                   <span class="data-value">${squadData.foreigners}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Milli Oyuncular</span>
                   <span class="data-value">${squadData.national_players}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Altyapı Kökenli</span>
                   <span class="data-value">${squadData.academy}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Ort. Sözleşme</span>
                   <span class="data-value">${squadData.avg_contract}</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Sakatlıklar</span>
                   <span class="data-value danger">${squadData.injured} Oyuncu</span>
                </div>
                <div class="data-point">
                   <span class="data-label">Cezalılar</span>
                   <span class="data-value danger">${squadData.suspended} Oyuncu</span>
                </div>
             </div>
          </div>
        </div>

      </div>
    `;
  }

  window.Team = { init };
})();
