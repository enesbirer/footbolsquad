// Basit hash router: #/login, #/dashboard, #/player/:id, #/compare, #/transfer
// Her rota, /pages altındaki uygun HTML şablonunu yükler ve ilgili init fonksiyonunu çağırır.

const Router = (() => {
  const routes = {
    dashboard: { path: 'pages/dashboard.html', init: () => window.Dashboard && window.Dashboard.init() },
    compare: { path: 'pages/compare.html', init: () => window.Compare && window.Compare.loadComparePage() },
    transfer: { path: 'pages/transfer.html', init: () => window.Transfer && window.Transfer.loadTransferPage() },
    player: { path: 'pages/player.html', init: (params) => window.Detail && window.Detail.loadPlayerDetail(params.id, params.name) },
    kadro: { path: 'pages/kadro.html', init: () => window.Squad && window.Squad.init() },
    team: { path: 'pages/team.html', init: (params) => window.Team && window.Team.init(params) },
    fixtures: { path: 'pages/fixtures.html', init: (params) => window.Fixtures && window.Fixtures.init(params) },
    match: { path: 'pages/match.html', init: (params) => window.Match && window.Match.init(params) },
    users: { path: 'pages/users.html', init: () => window.Users && window.Users.init() },
    logs: { path: 'pages/logs.html', init: () => window.Logs && window.Logs.init() },
  };

  // Yardımcı: sidebar hep açık, arama sadece dashboard'da
  function updateShellForRoute(routeKey) {
    const sidebar = document.getElementById('sidebar');
    const topbarSearch = document.getElementById('globalSearch');
    
    // User page hides sidebar
    if (routeKey === 'users') {
        sidebar.style.display = 'none';
        if (topbarSearch) topbarSearch.style.display = 'none';
        // Main content full width
        const main = document.querySelector('.main-content');
        if (main) main.style.marginLeft = '0';
        return;
    }

    // Restore sidebar
    sidebar.style.display = 'flex';
    const main = document.querySelector('.main-content');
    if (main) main.style.marginLeft = '250px';

    if (topbarSearch) topbarSearch.style.display = 'none';
  }

  // HTML yükleyici
  async function load(path) {
    const res = await fetch(path);
    return res.text();
  }

  // Route çözümleyici
  async function resolve() {
    let hash = location.hash || '#/dashboard';
    
    // Check Auth
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser && !hash.includes('#/users')) {
        location.hash = '#/users';
        return;
    }

    const view = document.getElementById('app-view');

    // Parametreli rota: #/player/:id, #/team/:id, #/match/:id
    if (hash.startsWith('#/player/')) {
      const id = hash.split('/')[2];
      updateShellForRoute('player');
      view.innerHTML = await load(routes.player.path);
      routes.player.init({ id });
      return;
    }
    if (hash.startsWith('#/team/')) {
      const id = hash.split('/')[2] || '1';
      updateShellForRoute('team');
      view.innerHTML = await load(routes.team.path);
      routes.team.init({ id });
      return;
    }
    if (hash.startsWith('#/match/')) {
      const id = hash.split('/')[2];
      updateShellForRoute('match');
      view.innerHTML = await load(routes.match.path);
      routes.match.init({ id });
      return;
    }

    // Diğerleri
    const key = hash.replace('#/', '') || 'dashboard';
    const route = routes[key] || routes.dashboard;
    updateShellForRoute(key);
    view.innerHTML = await load(route.path);
    route.init();
  }

  function start() {
    window.addEventListener('hashchange', resolve);
    resolve();
  }

  return { start };
})();

// Uygulama başlangıcında router'ı çalıştır
document.addEventListener('DOMContentLoaded', () => Router.start());
