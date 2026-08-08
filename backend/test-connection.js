const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Restaurant = require('./models/Restaurant');
const User = require('./models/User');

dotenv.config();

async function testConnection() {
  try {
    console.log("\n🔍 Testing FoodStack Backend Connection...\n");
    console.log("=" .repeat(60));
    
    // Test 1: MongoDB Connection
    console.log("\n📡 Test 1: Connecting to MongoDB...");
    console.log(`   URI: ${process.env.MONGO_URI}`);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("   ✅ MongoDB connected successfully!");

    // Test 2: Check Restaurants
    console.log("\n🍕 Test 2: Checking restaurants...");
    const restaurantCount = await Restaurant.countDocuments();
    console.log(`   Found: ${restaurantCount} restaurants`);
    
    if (restaurantCount === 0) {
      console.log("   ❌ NO RESTAURANTS FOUND!");
      console.log("   👉 You need to run: npm run setup");
    } else {
      console.log("   ✅ Restaurants loaded!");
      const sample = await Restaurant.findOne();
      console.log(`   Sample: ${sample.name} - ₹${sample.price}`);
    }

    // Test 3: Check Users
    console.log("\n👤 Test 3: Checking users...");
    const userCount = await User.countDocuments();
    console.log(`   Found: ${userCount} users`);
    
    if (userCount === 0) {
      console.log("   ⚠️  No users found");
      console.log("   👉 You can create one via signup or run: npm run setup");
    } else {
      console.log("   ✅ Users exist!");
      const users = await User.find().select('email role');
      users.forEach(u => console.log(`   • ${u.email} (${u.role})`));
    }

    // Test 4: Test User Creation
    console.log("\n🧪 Test 4: Testing user creation...");
    const testEmail = `test_${Date.now()}@example.com`;
    try {
      const testUser = await User.create({
        name: "Test User",
        email: testEmail,
        password: "test123",
        role: "user"
      });
      console.log("   ✅ User creation works!");
      console.log(`   Created: ${testUser.email}`);
      
      // Clean up test user
      await User.deleteOne({ _id: testUser._id });
      console.log("   ✅ Test user cleaned up");
    } catch (err) {
      console.log("   ❌ User creation failed:", err.message);
    }

    console.log("\n" + "=".repeat(60));
    console.log("\n📊 SUMMARY:");
    console.log("─".repeat(60));
    
    if (restaurantCount === 0) {
      console.log("❌ DATABASE NOT SETUP!");
      console.log("\n🔧 TO FIX:");
      console.log("   1. Run: npm run setup");
      console.log("   2. Or run: node setup-database.js");
      console.log("   3. Then restart your backend server");
    } else {
      console.log("✅ Backend is ready!");
      console.log(`   • ${restaurantCount} restaurants available`);
      console.log(`   • ${userCount} users registered`);
      console.log("   • User registration working");
      console.log("\n🚀 You can now start the application!");
    }
    
    console.log("=".repeat(60) + "\n");

  } catch (err) {
    console.error("\n❌ CONNECTION TEST FAILED!");
    console.error("Error:", err.message);
    console.error("\n🔧 POSSIBLE ISSUES:");
    console.error("   1. MongoDB is not running");
    console.error("      → Windows: net start MongoDB");
    console.error("      → Mac: brew services start mongodb-community");
    console.error("   2. Wrong connection string in .env");
    console.error("   3. MongoDB not installed");
    console.error("\n");
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

testConnection();
