require('dotenv').config();
const mongoose = require('mongoose');
const Order = require('./models/order');

async function createTestOrders() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Create test orders
    const testOrders = [
      {
        items: [
          { name: "Margherita Pizza", qty: 2, price: 299 },
          { name: "Garlic Bread", qty: 1, price: 99 }
        ],
        total: 697,
        date: new Date()
      },
      {
        items: [
          { name: "Chicken Biryani", qty: 1, price: 249 },
          { name: "Raita", qty: 1, price: 49 }
        ],
        total: 298,
        date: new Date(Date.now() - 24 * 60 * 60 * 1000) // 1 day ago
      },
      {
        items: [
          { name: "Veg Burger", qty: 3, price: 149 },
          { name: "French Fries", qty: 2, price: 79 }
        ],
        total: 605,
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
      }
    ];

    console.log('📦 Creating test orders...');
    
    for (const orderData of testOrders) {
      const order = await Order.create(orderData);
      console.log(`✅ Created order: ${order._id}`);
    }

    console.log('\n🎉 Test orders created successfully!');
    
    // Show all orders
    const allOrders = await Order.find().sort({ date: -1 });
    console.log(`\n📋 Total orders in database: ${allOrders.length}`);
    console.log('\nOrders:');
    allOrders.forEach((order, idx) => {
      console.log(`\n${idx + 1}. Order ID: ${order._id}`);
      console.log(`   Date: ${order.date.toLocaleString()}`);
      console.log(`   Items: ${order.items.length}`);
      console.log(`   Total: ₹${order.total}`);
    });

    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

createTestOrders();
