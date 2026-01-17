// Chart.js ile çizim yapan yardımcı fonksiyonlar
// Line chart (sezon performansı) ve bar chart (oyuncu karşılaştırma)

/**
 * Oyuncu sezon performansı line chart
 * @param {HTMLCanvasElement|string} el - canvas veya selector
 * @param {Object} player - oyuncu nesnesi
 */
function renderSeasonLineChart(el, player) {
  const canvas = typeof el === 'string' ? document.querySelector(el) : el;
  if (!canvas || !player) return;
  const labels = ["Aylık 1","2","3","4","5","6","7","8","9","10","11","12"]; // Dummy etiketler
  const data = {
    labels,
    datasets: [{
      label: `${player.name} Sezon Performansı`,
      data: player.seasonPerformance,
      borderColor: '#1DB954',
      backgroundColor: 'rgba(29, 185, 84, 0.2)',
      tension: 0.3,
      borderWidth: 2,
      pointRadius: 3,
    }],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#e8f1ea' } } },
    scales: {
      x: { ticks: { color: '#a8b5ad' }, grid: { color: '#1e382b' } },
      y: { ticks: { color: '#a8b5ad' }, grid: { color: '#1e382b' }, suggestedMin: 0, suggestedMax: 10 },
    },
  };
  return new Chart(canvas.getContext('2d'), { type: 'line', data, options });
}

/**
 * İki oyuncu karşılaştırma bar chart
 * @param {HTMLCanvasElement|string} el - canvas veya selector
 * @param {Object} a - oyuncu A
 * @param {Object} b - oyuncu B
 */
function renderComparisonBarChart(el, a, b) {
  const canvas = typeof el === 'string' ? document.querySelector(el) : el;
  if (!canvas || !a || !b) return;
  const labels = ['Rating', 'Gol', 'Asist', 'Maaş'];
  const data = {
    labels,
    datasets: [
      {
        label: a.name,
        data: [a.rating, a.goals, a.assists, a.salary * 10],
        backgroundColor: 'rgba(29, 185, 84, 0.6)'
      },
      {
        label: b.name,
        data: [b.rating, b.goals, b.assists, b.salary * 10],
        backgroundColor: 'rgba(12, 75, 51, 0.6)'
      },
    ],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#e8f1ea' } } },
    scales: {
      x: { ticks: { color: '#a8b5ad' }, grid: { color: '#1e382b' } },
      y: { ticks: { color: '#a8b5ad' }, grid: { color: '#1e382b' } },
    },
  };
  return new Chart(canvas.getContext('2d'), { type: 'bar', data, options });
}

// Global olarak erişilebilir
window.ChartAPI = {
  renderSeasonLineChart,
  renderComparisonBarChart,
  renderPossessionDonut: function(el, possession){
    const canvas = typeof el === 'string' ? document.querySelector(el) : el;
    if (!canvas) return;
    const data = {
      labels: ['Biz','Rakip'],
      datasets: [{ data: [Number(possession||0), Math.max(0, 100-Number(possession||0))], backgroundColor: ['#1DB954','#0c4b33'] }]
    };
    const options = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#e8f1ea' } } } };
    return new Chart(canvas.getContext('2d'), { type: 'doughnut', data, options });
  }
};
