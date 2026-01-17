const Users = {
    async init() {
        // Clear current session if on users page (effectively logout)
        // But only if we explicitly navigated here via logout or initial load
        this.loadUsers();
    },

    async loadUsers() {
        try {
            const res = await apiRequest('/api/users');
            if (res.success) {
                this.renderUsers(res.data);
            }
        } catch (err) {
            console.error('Failed to load users', err);
            // Fallback for demo if API fails completely (though backend should handle mock)
        }
    },

    renderUsers(users) {
        const grid = document.getElementById('users-grid');
        if (!grid) return;

        let html = users.map(user => `
            <div class="user-card" onclick="Users.selectUser(${user.id}, '${user.name}', '${user.manager_name}', '${user.team_preference}')">
                <button class="delete-user-btn" onclick="event.stopPropagation(); Users.deleteUser(${user.id})">
                    <i class="fas fa-trash"></i>
                </button>
                <div class="user-avatar" style="background-color: ${user.theme_color || '#3b82f6'}; border-color: ${user.theme_color || '#3b82f6'}">
                    ${user.name.charAt(0).toUpperCase()}
                </div>
                <div class="user-name">${user.name}</div>
                <div class="user-manager">${user.manager_name}</div>
                <div style="font-size: 0.8rem; color: #64748b; margin-top: 5px;">${user.team_preference || 'Takım Yok'}</div>
            </div>
        `).join('');

        // Add "New User" card at the end
        html += `
            <div class="user-card add-user-card" onclick="Users.showAddUserModal()">
                <div class="add-icon">
                    <i class="fas fa-plus"></i>
                </div>
                <div class="user-name" style="font-size: 1.2rem; color: inherit;">Yeni Kullanıcı</div>
                <div class="user-manager">Profil oluştur</div>
            </div>
        `;

        grid.innerHTML = html;
    },

    async selectUser(id, name, manager, team) {
        // Save user session
        const user = { id, name, manager_name: manager, team_preference: team };
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Update App State
        window.App.currentUser = user;
        
        // Log user login
        try {
            await window.apiRequest('/api/users/login', {
                method: 'POST',
                body: JSON.stringify({ user_id: id, user_name: name })
            });
        } catch (err) {
            console.error('Login log error:', err);
            // Don't block login if logging fails
        }
        
        // Redirect to dashboard
        window.location.hash = '#/dashboard';
        
        // Reload page to ensure all components pick up the new user (cleanest way for prototype)
        // Or trigger a global event. Reload is safer for "mockDataHelper" logic to apply everywhere.
        setTimeout(() => location.reload(), 100);
    },

    async createUser() {
        const name = document.getElementById('newUserName').value;
        const manager = document.getElementById('newManagerName').value;
        const team = document.getElementById('newTeamPref').value;

        if (!name || !manager) return alert('Lütfen tüm alanları doldurun.');

        let color = '#3b82f6';
        if (team === 'Galatasaray') color = '#A90432';
        if (team === 'Fenerbahçe') color = '#002D72';
        if (team === 'Beşiktaş') color = '#000000';
        if (team === 'Real Madrid') color = '#FFFFFF'; // White/Blue
        if (team === 'Barcelona') color = '#A50044';
        if (team === 'Liverpool') color = '#C8102E';
        if (team === 'Manchester City') color = '#6CABDD';
        if (team === 'Atletico Madrid') color = '#CB3524';

        try {
            await apiRequest('/api/users', {
                method: 'POST',
                body: JSON.stringify({
                    name,
                    manager_name: manager,
                    team_preference: team,
                    theme_color: color
                })
            });
            this.closeAddUserModal();
            this.loadUsers();
        } catch (err) {
            console.error('Create user failed', err);
        }
    },

    async deleteUser(id) {
        if (!confirm('Bu kullanıcıyı silmek istediğinize emin misiniz?')) return;
        try {
            await apiRequest(`/api/users/${id}`, { method: 'DELETE' });
            this.loadUsers();
        } catch (err) {
            console.error('Delete user failed', err);
        }
    },

    showAddUserModal() {
        document.getElementById('addUserModal').style.display = 'block';
    },

    closeAddUserModal() {
        document.getElementById('addUserModal').style.display = 'none';
    }
};

// Expose globally
window.Users = Users;
