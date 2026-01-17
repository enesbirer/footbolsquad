(function(){
  async function loadComparePage() {
    const app = document.getElementById('app-view');
    app.innerHTML = `
      <div style="padding: 20px; max-width: 1000px; margin: 0 auto;">
        <h2 style="margin-bottom:20px;">Oyuncu Karşılaştırma</h2>
        
        <div class="card" style="margin-bottom:20px; display:flex; gap:20px; align-items:center; justify-content:center;">
          <div style="flex:1;">
             <label style="display:block; margin-bottom:5px; font-weight:600;">Oyuncu A</label>
             <select id="compareA" class="input" style="width:100%;"><option>Yükleniyor...</option></select>
          </div>
          <div style="font-weight:bold; font-size:20px; color:#ccc;">VS</div>
          <div style="flex:1;">
             <label style="display:block; margin-bottom:5px; font-weight:600;">Oyuncu B</label>
             <select id="compareB" class="input" style="width:100%;"><option>Yükleniyor...</option></select>
          </div>
        </div>

        <div id="compareContent" style="display:none;">
           <!-- Chart Section -->
           <div class="card" style="height:300px; margin-bottom:20px;">
              <canvas id="compareChartCanvas"></canvas>
           </div>

           <table class="compare-table">
             <thead>
               <tr>
                 <th style="width:33%;">Özellik</th>
                 <th style="width:33%; text-align:center;" id="nameA">Oyuncu A</th>
                 <th style="width:33%; text-align:center;" id="nameB">Oyuncu B</th>
               </tr>
             </thead>
             <tbody id="compareTableBody">
               <!-- Rows injected here -->
             </tbody>
           </table>

           <div style="margin-top:24px; background:#fff; border:1px solid #eee; border-radius:12px; padding:20px;">
              <h3 style="margin-top:0; border-bottom:1px solid #eee; padding-bottom:10px;">Detaylı Analiz</h3>
              <div id="detailDiv" style="font-family: monospace; white-space: pre-wrap; color:#555; line-height:1.6;">
                 <!-- Text detail injected here -->
              </div>
           </div>
        </div>
      </div>
    `;

    const selA = document.getElementById('compareA');
    const selB = document.getElementById('compareB');
    const contentDiv = document.getElementById('compareContent');
    const tableBody = document.getElementById('compareTableBody');
    const nameA = document.getElementById('nameA');
    const nameB = document.getElementById('nameB');
    const detailDiv = document.getElementById('detailDiv');

    // Load Players
    try {
      const players = window.DataAPI.getPlayers(); // Use local data for speed/reliability
      const opts = players.map(p => `<option value="${p.id}">${p.name} (${p.position})</option>`).join('');
      selA.innerHTML = `<option value="">Seçiniz</option>` + opts;
      selB.innerHTML = `<option value="">Seçiniz</option>` + opts;
    } catch(e) {
      selA.innerHTML = `<option>Hata</option>`;
      selB.innerHTML = `<option>Hata</option>`;
    }

    let chartInstance = null;

    function update() {
       const idA = selA.value;
       const idB = selB.value;
       
       if (!idA || !idB) {
         contentDiv.style.display = 'none';
         return;
       }

       const pA = window.DataAPI.getPlayer(idA);
       const pB = window.DataAPI.getPlayer(idB);

       if (!pA || !pB) return;

       contentDiv.style.display = 'block';
       nameA.innerText = pA.name;
       nameB.innerText = pB.name;

       // Stats calculation
       const statsA = window.DataAPI.getStats(idA) || [];
       const statsB = window.DataAPI.getStats(idB) || [];

       const sumA = { matches: 0, goals: 0, assists: 0 };
       statsA.forEach(s => {
          sumA.matches += (s.matches_played || 0);
          sumA.goals += (s.goals || 0);
          sumA.assists += (s.assists || 0);
       });

       const sumB = { matches: 0, goals: 0, assists: 0 };
       statsB.forEach(s => {
          sumB.matches += (s.matches_played || 0);
          sumB.goals += (s.goals || 0);
          sumB.assists += (s.assists || 0);
       });

       // Render Chart
       const ctx = document.getElementById('compareChartCanvas').getContext('2d');
       if (chartInstance) {
         chartInstance.destroy();
       }

       chartInstance = new Chart(ctx, {
         type: 'bar',
         data: {
           labels: ['Maç', 'Gol', 'Asist'],
           datasets: [
             {
               label: pA.name,
               data: [sumA.matches, sumA.goals, sumA.assists],
               backgroundColor: 'rgba(54, 162, 235, 0.6)',
               borderColor: 'rgba(54, 162, 235, 1)',
               borderWidth: 1
             },
             {
               label: pB.name,
               data: [sumB.matches, sumB.goals, sumB.assists],
               backgroundColor: 'rgba(255, 99, 132, 0.6)',
               borderColor: 'rgba(255, 99, 132, 1)',
               borderWidth: 1
             }
           ]
         },
         options: {
           responsive: true,
           maintainAspectRatio: false,
           scales: {
             y: { beginAtZero: true }
           },
           plugins: {
             legend: { position: 'top' },
             title: { display: true, text: 'Performans Karşılaştırması' }
           }
         }
       });

       const metrics = [
         { label: 'İsim', valA: pA.name, valB: pB.name },
         { label: 'Pozisyon', valA: pA.position, valB: pB.position },
         { label: 'Yaş', valA: pA.age, valB: pB.age },
         { label: 'Rating', valA: pA.rating, valB: pB.rating },
         { label: 'Piyasa Değeri', valA: `${(pA.market_value||0).toLocaleString()} $`, valB: `${(pB.market_value||0).toLocaleString()} $` },
         { label: 'Maaş', valA: `${(pA.salary||0).toLocaleString()} $`, valB: `${(pB.salary||0).toLocaleString()} $` },
         { label: 'Uyruk', valA: pA.nationality, valB: pB.nationality },
         { label: 'Maç', valA: sumA.matches, valB: sumB.matches },
         { label: 'Gol', valA: sumA.goals, valB: sumB.goals },
         { label: 'Asist', valA: sumA.assists, valB: sumB.assists }
       ];

       tableBody.innerHTML = metrics.map(m => `
         <tr>
           <td>${m.label}</td>
           <td>${m.valA}</td>
           <td>${m.valB}</td>
         </tr>
       `).join('');

       // Standard Text Div (removed complex formatting)
       detailDiv.innerHTML = `
Kıyaslama:
${pA.name}: ${pA.rating} Rating, ${pA.age} Yaş
${pB.name}: ${pB.rating} Rating, ${pB.age} Yaş
       `.trim();
    }

    selA.onchange = update;
    selB.onchange = update;
  }

  window.Compare = { loadComparePage };
})();
