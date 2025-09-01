const db = require('../config/database');

class Store {
  static async create(storeData) {
    const { name, email, address, owner_id } = storeData;
    const [result] = await db.execute(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, email, address, owner_id]
    );
    return result.insertId;
  }

  static async findByEmail(email) {
    const [rows] = await db.execute(
      'SELECT * FROM stores WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  static async findAll(filters = {}) {
    let query = `
      SELECT s.*, 
             COALESCE(AVG(r.rating), 0) as average_rating,
             ${filters.userId ? 'ur.rating as user_rating' : 'NULL as user_rating'}
      FROM stores s 
      LEFT JOIN ratings r ON s.id = r.store_id
      ${filters.userId ? 'LEFT JOIN ratings ur ON s.id = ur.store_id AND ur.user_id = ?' : ''}
      WHERE 1=1
    `;
    const params = [];
    
    if (filters.userId) {
      params.push(filters.userId);
    }

    if (filters.name) {
      query += ' AND s.name LIKE ?';
      params.push(`%${filters.name}%`);
    }
    if (filters.email) {
      query += ' AND s.email LIKE ?';
      params.push(`%${filters.email}%`);
    }
    if (filters.address) {
      query += ' AND s.address LIKE ?';
      params.push(`%${filters.address}%`);
    }

    query += ` GROUP BY s.id ORDER BY ${filters.sortBy || 's.name'} ${filters.sortOrder || 'ASC'}`;

    const [rows] = await db.execute(query, params);
    return rows;
  }

  static async searchByNameAndAddress(searchTerm) {
    const [rows] = await db.execute(`
      SELECT s.*, 
             COALESCE(AVG(r.rating), 0) as average_rating
      FROM stores s 
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.name LIKE ? OR s.address LIKE ?
      GROUP BY s.id
      ORDER BY s.name
    `, [`%${searchTerm}%`, `%${searchTerm}%`]);
    return rows;
  }
}

module.exports = Store;
