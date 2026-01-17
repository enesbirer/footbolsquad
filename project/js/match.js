(function(){
  async function init({ id }) {
    const sumEl = document.getElementById('matchSummary');
    const lineupEl = document.getElementById('lineupBox');
    try {
      const d = await window.apiRequest(`/api/matches/details/${id}`);
      const l = await window.apiRequest(`/api/matches/lineup/${id}`);
      const m = d.data;
      sumEl.innerHTML = `
        <div style="display:grid; grid-template-columns: repeat(3,1fr); gap:8px;">
          <div class="stat"><div class="label">Skor</div><div class="value">${m.goals_for}-${m.goals_against}</div></div>
          <div class="stat"><div class="label">Topa Sahip Olma</div><div class="value">%${Number(m.possession || 0)}</div></div>
          <div class="stat"><div class="label">Pas Başarı</div><div class="value">%${Number(m.pass_accuracy || 0)}</div></div>
          <div class="stat"><div class="label">Şut</div><div class="value">${m.shots}</div></div>
          <div class="stat"><div class="label">İsabetli Şut</div><div class="value">${m.shots_on_target}</div></div>
          <div class="stat"><div class="label">Kartlar</div><div class="value">${m.yellow_cards}/${m.red_cards}</div></div>
        </div>`;
      lineupEl.innerHTML = (l.data || []).map(p => `
        <div class="row">
          <div class="name">${p.player_id}</div>
          <div class="meta">${p.position} • Dakika: ${p.minutes_played || 0}</div>
          <div class="meta">Rating: ${Number(p.rating || 0)} • Gol: ${p.goals || 0} • Asist: ${p.assists || 0}</div>
          <div class="meta">Kart: ${p.cards_yellow || 0}/${p.cards_red || 0}</div>
        </div>`).join('') || '<div>Veri yok</div>';
      ChartAPI.renderPossessionDonut('#possessionChart', Number(m.possession || 0));
    } catch (e) {
      sumEl.innerHTML = `<div class="card">Hata: ${e.message}</div>`;
    }
  }
  window.Match = { init };
})();
