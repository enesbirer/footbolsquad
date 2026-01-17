const User = require('../models/userModel');
const { handleDbError } = require('../utils/mockDataHelper');
const { logOperation } = require('../utils/logger');
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/users.json');

// Helper to load users from JSON
function loadUsers() {
    try {
        if (!fs.existsSync(DATA_FILE)) {
             // Create if not exists
             const initial = [
                { id: 1, name: 'Vefa', manager_name: 'Fatih Terim', team_preference: 'Galatasaray', theme_color: '#A90432' },
                { id: 2, name: 'AFK', manager_name: 'Şenol Güneş', team_preference: 'Beşiktaş', theme_color: '#000000' },
                { id: 3, name: 'Enes', manager_name: 'Jose Mourinho', team_preference: 'Fenerbahçe', theme_color: '#002D72' }
             ];
             fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2));
             return initial;
        }
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (e) {
        console.error('Error reading users.json:', e);
        return [];
    }
}

// Helper to save users to JSON
function saveUsers(users) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
    } catch (e) {
        console.error('Error writing users.json:', e);
    }
}

async function listUsers(req, res, next) {
  try {
    const users = await User.getAllUsers();
    res.json({ success: true, data: users });
  } catch (err) {
    // If DB fails, load from JSON
    if (err.code === 'ECONNREFUSED' || err.code === 'ETIMEDOUT' || err.code === 'ER_NO_SUCH_TABLE') {
        const users = loadUsers();
        return res.json({ 
            success: true, 
            data: users,
            warning: 'Veritabanı bağlantısı yok, yerel kayıtlar kullanılıyor.' 
        });
    }
    next(err);
  }
}

async function createUser(req, res, next) {
  try {
    const id = await User.createUser(req.body);
    // Log user creation (trigger will also log, but this ensures it's logged)
    await logOperation('users', 'INSERT', id, null, req.body, 'system');
    res.status(201).json({ success: true, id });
  } catch (err) {
     // Mock behavior for creation with persistence
     if (err.code === 'ECONNREFUSED' || err.code === 'ETIMEDOUT' || err.code === 'ER_NO_SUCH_TABLE') {
        const users = loadUsers();
        const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        const newUser = { ...req.body, id: newId, created_at: new Date().toISOString() };
        users.unshift(newUser); // Add to beginning to mimic DESC order
        saveUsers(users);
        return res.status(201).json({ success: true, id: newId, warning: 'Offline mod: Kullanıcı yerel dosyaya kaydedildi.' });
    }
    next(err);
  }
}

async function deleteUser(req, res, next) {
  try {
    // Get user before deletion for logging
    const user = await User.getUserById(req.params.id);
    await User.deleteUser(req.params.id);
    // Log user deletion (trigger will also log, but this ensures it's logged)
    if (user) {
      await logOperation('users', 'DELETE', req.params.id, user, null, 'system');
    }
    res.json({ success: true });
  } catch (err) {
    // Mock behavior for deletion with persistence
    if (err.code === 'ECONNREFUSED' || err.code === 'ETIMEDOUT' || err.code === 'ER_NO_SUCH_TABLE') {
        const users = loadUsers();
        const index = users.findIndex(u => u.id == req.params.id);
        if (index > -1) {
            users.splice(index, 1);
            saveUsers(users);
        }
        return res.json({ success: true, warning: 'Offline mod: Kullanıcı yerel dosyadan silindi.' });
    }
    next(err);
  }
}

// Log user login
async function logUserLogin(req, res, next) {
  try {
    const { user_id, user_name } = req.body;
    // Log login as a special entry - we'll use users table with a note
    await logOperation('users', 'UPDATE', user_id || 0, null, { action: 'LOGIN', user_name }, user_name || 'system');
    res.json({ success: true });
  } catch (err) {
    // Don't fail the request if logging fails
    console.error('Login log error:', err);
    res.json({ success: true, warning: 'Log kaydedilemedi' });
  }
}

module.exports = {
  listUsers,
  createUser,
  deleteUser,
  logUserLogin
};
