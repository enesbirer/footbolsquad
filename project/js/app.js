// Uygulama mantığı: login, dashboard filtreleri, player detay, karşılaştırma ve transfer sayfaları
// NOT: Sayfa init fonksiyonları artık router.js ve ilgili sayfa scriptleri (dashboard.js, squad.js vb.) tarafından yönetilmektedir.

const API_BASE_URL = "http://localhost:5000";

async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  // Append user_id to query params if logged in
  let url = `${API_BASE_URL}${endpoint}`;
  if (window.App && window.App.currentUser && window.App.currentUser.id) {
      const separator = url.includes('?') ? '&' : '?';
      url += `${separator}user_id=${window.App.currentUser.id}`;
  }

  const res = await fetch(url, { ...options, headers });
  let payload = null;
  try { payload = await res.json(); } catch {}
  if (!res.ok) throw new Error(payload?.message || (payload?.errors ? JSON.stringify(payload.errors) : `API Error (${res.status})`));
  return payload;
}

const AppState = {
  filters: {
    search: '',
    position: 'ALL',
    ageMin: '',
    ageMax: '',
    ratingMin: '',
    goalsMin: '',
    orderBy: 'rating_desc',
  },
  charts: {
    playerChart: null,
    compareChart: null,
  },
  kadro: { starters: [], bench: [] },
  currentUser: null
};

// Global erişim için
window.App = AppState;
window.apiRequest = apiRequest;

// Load User Session
try {
    const user = localStorage.getItem('currentUser');
    if (user) {
        AppState.currentUser = JSON.parse(user);
        updateSidebarUser(AppState.currentUser);
    }
} catch(e) { console.error('User load error', e); }

function updateSidebarUser(user) {
    const nameEl = document.getElementById('sidebarUserName');
    const teamEl = document.getElementById('sidebarUserTeam');
    const avatarEl = document.getElementById('sidebarUserAvatar');
    const menuNameEl = document.getElementById('menuUserName');
    const navTeamLink = document.getElementById('navTeamLink');
    
    if (nameEl) nameEl.textContent = user.name;
    if (teamEl) teamEl.textContent = user.team_preference || 'Takım Yok';
    if (menuNameEl) menuNameEl.textContent = user.name;

    // Update Team Link based on user preference
    if (navTeamLink && user.team_preference) {
        // TEAM_MAPPING definition should be available or we use a fallback mapping here if not global
        // Assuming simple mapping or stored ID. If name is stored, map it.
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
        const tid = TEAM_MAPPING[user.team_preference] || 1;
        navTeamLink.href = `#/team/${tid}`;
    }
    
    if (avatarEl) {
        avatarEl.textContent = user.name.charAt(0).toUpperCase();
        // Simple hash for color if not saved
        if (user.theme_color) {
            avatarEl.style.backgroundColor = user.theme_color;
        }
    }
}
// Expose for updates
window.updateSidebarUser = updateSidebarUser;

// Extend DataAPI with navigation helper if needed
if (window.DataAPI) {
  window.DataAPI.openPlayerDetails = (id, name) => { 
    if (name) {
        location.hash = `#/player/${id}/${encodeURIComponent(name)}`;
    } else {
        location.hash = `#/player/${id}`;
    }
  };
}
// Also ensure it works if DataAPI loads later (unlikely but safe)
window.addEventListener('load', () => {
  if (window.DataAPI && !window.DataAPI.openPlayerDetails) {
    window.DataAPI.openPlayerDetails = (id, name) => { 
        if (name) {
            location.hash = `#/player/${id}/${encodeURIComponent(name)}`;
        } else {
            location.hash = `#/player/${id}`;
        }
    };
  }
});

// Kaydedilmiş kadro varsa yükle
try {
  const savedSquad = localStorage.getItem('kadro');
  if (savedSquad) {
    const parsed = JSON.parse(savedSquad);
    if (parsed && Array.isArray(parsed.starters) && Array.isArray(parsed.bench)) {
      AppState.kadro = parsed;
    }
  }
} catch {}

function isLoggedIn() { return true; }
function requireAuth() { /* login kaldırıldı */ }

// Genel olaylar: hamburger ve logout
function initShellEvents() {
  const burger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const logoutBtn = document.getElementById('logoutBtn');
  if (burger) burger.addEventListener('click', () => sidebar.classList.toggle('open'));
  if (logoutBtn) logoutBtn.addEventListener('click', () => { location.hash = '#/dashboard'; });
}

document.addEventListener('DOMContentLoaded', initShellEvents);
