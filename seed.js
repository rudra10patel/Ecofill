// ============================================
// SEED DATA - For creating demo data
// Run: node seed.js (after starting the server)
// ============================================

const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Station = require('./models/Station');
const Brand = require('./models/Brand');
const Product = require('./models/Product');

const seedDatabase = async () => {
  try {
    console.log('🌱 Seeding database...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecofill');
    console.log('✅ Connected to MongoDB');

    // Clear existing data (optional)
    // await User.deleteMany({});
    // await Station.deleteMany({});
    // await Brand.deleteMany({});
    // await Product.deleteMany({});

    // Create demo brands
    const brands = await Brand.insertMany([
      { name: 'EcoFlow', description: 'Natural shampoos', category: 'shampoo' },
      { name: 'GreenClean', description: 'Eco-friendly detergents', category: 'detergent' },
      { name: 'PureProtect', description: 'Safe cleaning solutions', category: 'cleaner' }
    ]);
    console.log('✅ Brands created:', brands.length);

    // Create demo operator user
    const operator = await User.create({
      name: 'Ravi Kumar',
      email: 'operator@ecofill.com',
      phone: '9123456789',
      role: 'operator',
      isVerified: true
    });
    console.log('✅ Operator user created');

    // Create demo station
    const station = await Station.create({
      name: 'Eco Refill - Downtown',
      location: 'Delhi',
      address: '123 Green Street, Delhi 110001',
      operator_id: operator._id,
      isApproved: true
    });
    console.log('✅ Station created');

    // Create demo products
    const products = await Product.insertMany([
      {
        name: 'Organic Shampoo',
        brand_id: brands[0]._id,
        station_id: station._id,
        price_per_ml: 2.50,
        stock_ml: 5000,
        category: 'shampoo'
      },
      {
        name: 'Liquid Detergent',
        brand_id: brands[1]._id,
        station_id: station._id,
        price_per_ml: 1.80,
        stock_ml: 8000,
        category: 'detergent'
      },
      {
        name: 'Eco Cleaner',
        brand_id: brands[2]._id,
        station_id: station._id,
        price_per_ml: 3.20,
        stock_ml: 4000,
        category: 'cleaner'
      }
    ]);
    console.log('✅ Products created:', products.length);

    console.log('');
    console.log('🎉 Database seeding completed!');
    console.log('');
    console.log('📋 Demo Credentials:');
    console.log('   Operator Email: operator@ecofill.com');
    console.log('   Station ID:', station._id.toString());
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
