const db = require('../config/database');

class User {
  static async create(userData) {
    const { name, email, password, address, role } = userData;
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, password, address, role]
    );
    return result.insertId;
  }

  static async findByEmail(email) {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT id, name, email, address, role, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async findByIdWithRating(id) {
    const [rows] = await db.execute(`
      SELECT u.*, 
             CASE WHEN u.role = 'store_owner' THEN 
               (SELECT AVG(r.rating) FROM ratings r 
                JOIN stores s ON r.store_id = s.id 
                WHERE s.owner_id = u.id)
             END as average_rating
      FROM users u WHERE u.id = ?
    `, [id]);
    return rows[0];
  }

  static async findAll(filters = {}) {
    let query = `
      SELECT u.*, 
             CASE WHEN u.role = 'store_owner' THEN 
               (SELECT AVG(r.rating) FROM ratings r 
                JOIN stores s ON r.store_id = s.id 
                WHERE s.owner_id = u.id)
             END as average_rating
      FROM users u WHERE 1=1
    `;
    const params = [];

    if (filters.name) {
      query += ' AND u.name LIKE ?';
      params.push(`%${filters.name}%`);
    }
    if (filters.email) {
      query += ' AND u.email LIKE ?';
      params.push(`%${filters.email}%`);
    }
    if (filters.address) {
      query += ' AND u.address LIKE ?';
      params.push(`%${filters.address}%`);
    }
    if (filters.role) {
      query += ' AND u.role = ?';
      params.push(filters.role);
    }

    query += ` ORDER BY ${filters.sortBy || 'name'} ${filters.sortOrder || 'ASC'}`;

    const [rows] = await db.execute(query, params);
    return rows;
  }

  static async updatePassword(id, hashedPassword) {
    await db.execute(
      'UPDATE users SET password = ? WHERE id = ?',
      [hashedPassword, id]
    );
  }

  static async getDashboardStats() {
    const [userCount] = await db.execute('SELECT COUNT(*) as count FROM users');
    const [storeCount] = await db.execute('SELECT COUNT(*) as count FROM stores');
    const [ratingCount] = await db.execute('SELECT COUNT(*) as count FROM ratings');

    return {
      totalUsers: userCount[0].count,
      totalStores: storeCount[0].count,
      totalRatings: ratingCount[0].count
    };
  }
}

module.exports = User;
