// ============================================
// LOCAL JSON DATABASE
// ============================================

const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db.json');

// Initialize database
const defaultDb = {
  users: [
    {
      _id: 'user_1',
      name: 'John Customer',
      email: 'customer@test.com',
      phone: '9999999999',
      password: '$2a$10$Example', // bcrypt hash
      role: 'customer',
      totalRefills: 12,
      totalSpent: 3500,
      plasticSaved: 45,
      subscriptionActive: false
    },
    {
      _id: 'user_2',
      name: 'Alice Operator',
      email: 'operator@test.com',
      phone: '8888888888',
      password: '$2a$10$Example',
      role: 'operator',
      totalRefills: 156,
      totalSpent: 45000,
      plasticSaved: 850
    },
    {
      _id: 'user_3',
      name: 'Admin User',
      email: 'admin@test.com',
      phone: '7777777777',
      password: '$2a$10$Example',
      role: 'admin'
    }
  ],
  stations: [
    {
      _id: 'st_1',
      name: 'Eco Hub Downtown',
      location: 'Main Street, City Center',
      operator_id: 'user_2',
      isApproved: true,
      totalSales: 125000,
      totalRefills: 450
    },
    {
      _id: 'st_2',
      name: 'Green Valley Station',
      location: 'Valley Road, Suburb',
      operator_id: 'user_2',
      isApproved: true,
      totalSales: 85000,
      totalRefills: 310
    },
    {
      _id: 'st_3',
      name: 'Eco Plus Mall',
      location: 'Shopping Complex, Downtown',
      operator_id: 'user_2',
      isApproved: true,
      totalSales: 65000,
      totalRefills: 240
    }
  ],
  brands: [
    {
      _id: 'br_1',
      name: 'EcoWash',
      category: 'shampoo',
      isApproved: true
    },
    {
      _id: 'br_2',
      name: 'GreenClean',
      category: 'detergent',
      isApproved: true
    },
    {
      _id: 'br_3',
      name: 'NaturalCare',
      category: 'soap',
      isApproved: true
    }
  ],
  products: [
    {
      _id: 'prod_1',
      name: 'Shampoo - Herbal',
      brand_id: 'br_1',
      station_id: 'st_1',
      price_per_ml: 0.5,
      stock_ml: 5000,
      category: 'shampoo',
      isAvailable: true
    },
    {
      _id: 'prod_2',
      name: 'Detergent - Eco',
      brand_id: 'br_2',
      station_id: 'st_1',
      price_per_ml: 0.45,
      stock_ml: 8000,
      category: 'detergent',
      isAvailable: true
    },
    {
      _id: 'prod_3',
      name: 'Soap - Natural',
      brand_id: 'br_3',
      station_id: 'st_2',
      price_per_ml: 0.6,
      stock_ml: 3000,
      category: 'soap',
      isAvailable: true
    }
  ],
  transactions: [
    {
      _id: 'tr_1',
      user_id: 'user_1',
      station_id: 'st_1',
      product_id: 'prod_1',
      quantity_ml: 500,
      price: 250,
      status: 'completed',
      paymentStatus: 'paid',
      createdAt: new Date(Date.now() - 2*24*60*60*1000).toISOString()
    },
    {
      _id: 'tr_2',
      user_id: 'user_1',
      station_id: 'st_1',
      product_id: 'prod_2',
      quantity_ml: 250,
      price: 112.5,
      status: 'completed',
      paymentStatus: 'paid',
      createdAt: new Date(Date.now() - 5*24*60*60*1000).toISOString()
    }
  ]
};

class LocalDatabase {
  constructor() {
    this.data = this.loadDb();
  }

  loadDb() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const content = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(content);
      }
    } catch (error) {
      console.error('Error loading database:', error);
    }
    
    // Return default if file doesn't exist or error
    this.saveDb(defaultDb);
    return defaultDb;
  }

  saveDb(data) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
      console.error('Error saving database:', error);
    }
  }

  // Find
  findOne(collection, query) {
    return this.data[collection]?.find(item => {
      return Object.keys(query).every(key => item[key] === query[key]);
    });
  }

  findById(collection, id) {
    return this.data[collection]?.find(item => item._id === id);
  }

  find(collection, query = {}) {
    if (Object.keys(query).length === 0) {
      return this.data[collection] || [];
    }
    return this.data[collection]?.filter(item => {
      return Object.keys(query).every(key => item[key] === query[key]);
    }) || [];
  }

  // Create
  create(collection, data) {
    if (!this.data[collection]) {
      this.data[collection] = [];
    }
    const newItem = {
      ...data,
      _id: data._id || `${collection}_${Date.now()}`
    };
    this.data[collection].push(newItem);
    this.saveDb(this.data);
    return newItem;
  }

  // Update
  updateOne(collection, query, updateData) {
    const item = this.findOne(collection, query);
    if (item) {
      Object.assign(item, updateData);
      this.saveDb(this.data);
      return item;
    }
    return null;
  }

  updateById(collection, id, updateData) {
    const item = this.findById(collection, id);
    if (item) {
      Object.assign(item, updateData);
      this.saveDb(this.data);
      return item;
    }
    return null;
  }

  // Delete
  deleteOne(collection, query) {
    const index = this.data[collection]?.findIndex(item => {
      return Object.keys(query).every(key => item[key] === query[key]);
    });
    if (index !== -1 && index !== undefined) {
      this.data[collection].splice(index, 1);
      this.saveDb(this.data);
      return true;
    }
    return false;
  }

  deleteById(collection, id) {
    const index = this.data[collection]?.findIndex(item => item._id === id);
    if (index !== -1 && index !== undefined) {
      this.data[collection].splice(index, 1);
      this.saveDb(this.data);
      return true;
    }
    return false;
  }

  // Count
  countDocuments(collection, query = {}) {
    return this.find(collection, query).length;
  }

  // Get all from collection
  getAll(collection) {
    return this.data[collection] || [];
  }
}

module.exports = new LocalDatabase();
