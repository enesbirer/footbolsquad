const db = require('../config/db');

class User {
  static async getAllUsers() {
    const [rows] = await db.query('SELECT * FROM users ORDER BY created_at DESC');
    return rows;
  }

  static async getUserById(id) {
    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  static async createUser(user) {
    const { name, manager_name, team_preference, theme_color } = user;
    const [result] = await db.query(
      'INSERT INTO users (name, manager_name, team_preference, theme_color) VALUES (?, ?, ?, ?)',
      [name, manager_name, team_preference, theme_color || '#3b82f6']
    );
    return result.insertId;
  }

  static async deleteUser(id) {
    await db.query('DELETE FROM users WHERE id = ?', [id]);
  }
}

module.exports = User;
