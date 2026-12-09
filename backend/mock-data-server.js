const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

console.log('\n🎭 MOCK DATA SERVER');
console.log('==================\n');
console.log('⚠️  This server uses IN-MEMORY data (no database needed)');
console.log('⚠️  Data will reset when you restart the server\n');

const mockRestaurants = [
  {
    _id: "mock001",
    name: "Pizza Paradise",
    type: "pizza",
    price: 299,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
    description: "Wood-fired artisan pizzas with fresh mozzarella and authentic Italian flavors"
  },
  {
    _id: "mock002",
    name: "Burger Castle",
    type: "burger",
    price: 199,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    description: "Juicy gourmet burgers made with premium beef and artisan buns"
  },
  {
    _id: "mock003",
    name: "Biryani House",
    type: "biryani",
    price: 249,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
    description: "Authentic Hyderabadi biryani with aromatic basmati rice and tender meat"
  },
  {
    _id: "mock004",
    name: "Chinese Dragon",
    type: "chinese",
    price: 179,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400",
    description: "Indo-Chinese favorites with wok-tossed noodles and spicy gravies"
  },
  {
    _id: "mock005",
    name: "Veg Delight",
    type: "veg",
    price: 149,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400",
    description: "Fresh vegetarian dishes with organic ingredients and healthy options"
  },
  {
    _id: "mock006",
    name: "South Spice",
    type: "south",
    price: 129,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400",
    description: "Crispy dosas, fluffy idlis, and authentic South Indian flavors"
  },
  {
    _id: "mock007",
    name: "Dessert Heaven",
    type: "dessert",
    price: 99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400",
    description: "Decadent desserts, pastries, and sweet treats for every occasion"
  },
  {
    _id: "mock008",
    name: "Punjabi Dhaba",
    type: "north",
    price: 199,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400",
    description: "Rich North Indian curries with tandoori specialties and buttery naans"
  }
];

let mockOrders = [
  {
    _id: "order001",
    items: [
      { name: "Margherita Pizza", qty: 2, price: 299 },
      { name: "Garlic Bread", qty: 1, price: 99 }
    ],
    total: 697,
    date: new Date().toISOString()
  },
  {
    _id: "order002",
    items: [
      { name: "Chicken Biryani", qty: 1, price: 249 }
    ],
    total: 249,
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  }
];

let mockUsers = [];

// Restaurants
app.get('/api/restaurants', (req, res) => {
  console.log('📋 GET /api/restaurants');
  res.json(mockRestaurants);
});

app.get('/api/restaurants/:id', (req, res) => {
  console.log(`📋 GET /api/restaurants/${req.params.id}`);
  const restaurant = mockRestaurants.find(r => r._id === req.params.id);
  if (restaurant) {
    res.json(restaurant);
  } else {
    res.status(404).json({ message: "Restaurant not found" });
  }
});

// Orders
app.post('/api/orders', (req, res) => {
  console.log('📦 POST /api/orders');
  const order = {
    _id: `order${Date.now()}`,
    ...req.body,
    date: req.body.date || new Date().toISOString()
  };
  mockOrders.push(order);
  console.log(`✅ Order created: ${order._id}`);
  res.status(201).json({ message: "Saved", id: order._id });
});

app.get('/api/orders', (req, res) => {
  console.log('📋 GET /api/orders');
  res.json(mockOrders);
});

// Auth - Register
app.post('/api/auth/register', (req, res) => {
  console.log('👤 POST /api/auth/register');
  const { name, email, password } = req.body;
  
  const existing = mockUsers.find(u => u.email === email);
  if (existing) {
    return res.status(400).json({ message: "Email already registered" });
  }
  
  const user = {
    _id: `user${Date.now()}`,
    name,
    email,
    role: 'user'
  };
  mockUsers.push(user);
  console.log(`✅ User registered: ${email}`);
  res.status(201).json({ 
    message: "Registered successfully",
    id: user._id,
    name: user.name,
    email: user.email
  });
});

// Auth - Login
app.post('/api/auth/login', (req, res) => {
  console.log('🔐 POST /api/auth/login');
  const { email, password } = req.body;
  
  let user = mockUsers.find(u => u.email === email);
  if (!user) {
    // Create user on the fly for testing
    user = {
      _id: `user${Date.now()}`,
      name: email.split('@')[0],
      email,
      role: 'user'
    };
    mockUsers.push(user);
  }
  
  console.log(`✅ Login successful: ${email}`);
  res.json({ 
    message: "Login success",
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role
  });
});

// Auth - Send OTP
app.post('/api/auth/send-otp', (req, res) => {
  console.log('📱 POST /api/auth/send-otp');
  const { mobile } = req.body;
  const otp = "1234"; // Fixed OTP for testing
  console.log(`✅ OTP sent to ${mobile}: ${otp}`);
  res.json({ 
    message: "OTP sent successfully!",
    mobile: mobile,
    otp: otp
  });
});

// Auth - Verify OTP
app.post('/api/auth/verify-otp', (req, res) => {
  console.log('📱 POST /api/auth/verify-otp');
  const { mobile, otp, name } = req.body;
  
  if (otp !== "1234") {
    return res.status(400).json({ message: "Invalid OTP" });
  }
  
  let user = mockUsers.find(u => u.mobile === mobile);
  if (!user) {
    user = {
      _id: `user${Date.now()}`,
      name: name || `User_${mobile.slice(-4)}`,
      mobile,
      email: `${mobile}@foodstack.local`,
      role: 'user'
    };
    mockUsers.push(user);
  }
  
  console.log(`✅ OTP verified for ${mobile}`);
  res.json({ 
    message: "Login success",
    id: user._id,
    name: user.name,
    mobile: user.mobile,
    email: user.email,
    role: user.role
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.send("FoodStack Mock Backend - Running with in-memory data");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n✅ Mock server started successfully!`);
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`\n📊 Mock Data Available:`);
  console.log(`   - ${mockRestaurants.length} restaurants`);
  console.log(`   - ${mockOrders.length} orders`);
  console.log(`   - ${mockUsers.length} users\n`);
  console.log(`💡 Test it in browser:`);
  console.log(`   http://localhost:${PORT}/api/restaurants\n`);
  console.log(`⚠️  Remember: This is MOCK data - no real database!\n`);
});
