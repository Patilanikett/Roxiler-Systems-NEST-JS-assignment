const User = require('../models/User');
const bcrypt = require('bcryptjs');

class UserController {
  async getAllUsers(req, res) {
    try {
      const { name, email, address, role, sortBy = 'name', sortOrder = 'ASC' } = req.query;
      
      const users = await User.findAll({
        name,
        email,
        address,
        role,
        sortBy,
        sortOrder
      });

      res.json(users);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async createUser(req, res) {
    try {
      const { name, email, password, address, role } = req.body;
      
      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const userId = await User.create({
        name,
        email,
        password: hashedPassword,
        address,
        role
      });

      res.status(201).json({
        message: 'User created successfully',
        userId
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async getUserById(req, res) {
    try {
      const { id } = req.params;
      const user = await User.findByIdWithRating(id);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async getDashboardStats(req, res) {
    try {
      const stats = await User.getDashboardStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
}

module.exports = new UserController();
