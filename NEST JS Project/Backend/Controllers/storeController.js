const Store = require('../models/Store');

class StoreController {
  async getAllStores(req, res) {
    try {
      const { name, email, address, sortBy = 'name', sortOrder = 'ASC', userId } = req.query;
      
      const stores = await Store.findAll({
        name,
        email,
        address,
        sortBy,
        sortOrder,
        userId
      });

      res.json(stores);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async createStore(req, res) {
    try {
      const { name, email, address, owner_id } = req.body;
      
      const existingStore = await Store.findByEmail(email);
      if (existingStore) {
        return res.status(400).json({ message: 'Store already exists' });
      }

      const storeId = await Store.create({
        name,
        email,
        address,
        owner_id
      });

      res.status(201).json({
        message: 'Store created successfully',
        storeId
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async searchStores(req, res) {
    try {
      const { search } = req.query;
      const stores = await Store.searchByNameAndAddress(search);
      res.json(stores);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
}

module.exports = new StoreController();
