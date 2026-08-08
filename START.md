# 🚀 Quick Start Guide

## Step-by-Step Instructions

### 1️⃣ Install Dependencies

Open **TWO** terminal windows in your project root:

**Terminal 1 (Backend):**
```bash
cd backend
npm install
```

**Terminal 2 (Frontend):**
```bash
cd fronted
npm install
```

### 2️⃣ Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
# MongoDB should be running as a service
# Or start it manually:
mongod
```

**Mac/Linux:**
```bash
brew services start mongodb-community
# Or:
mongod
```

### 3️⃣ Start the Servers

**Terminal 1 (Backend) - Keep this running:**
```bash
cd backend
npm start
```

You should see:
```
✅ MongoDB connected
🚀 Server running at http://localhost:5000
```

**Terminal 2 (Frontend) - Keep this running:**
```bash
cd fronted
npm run dev
```

You should see:
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### 4️⃣ Open Your Browser

Navigate to: **http://localhost:5173/**

You'll see the beautiful login page with:
- ✨ 3D animated effects
- 🍕 Floating food particles
- 🎨 Glassmorphism design

### 5️⃣ Test the Application

**Option 1: Skip Login**
- Click the "Skip Login →" button in the top-right

**Option 2: Create Account**
- Click "Sign Up" button
- Fill in your details
- Click "Sign Up" to register
- Then sign in with your credentials

**Option 3: Use Test Account (if seeded)**
- Email: test@example.com
- Password: password123

## 🎯 What You'll See

1. **Login Page** - Stunning 3D login/signup interface
2. **Home Page** - Browse restaurants with beautiful cards
3. **Restaurant Details** - View menu items
4. **Shopping Cart** - Add items and checkout
5. **Dashboard** - View your orders

## ⚠️ Common Issues

### "Cannot connect to MongoDB"
- Make sure MongoDB is running
- Check if port 27017 is available

### "Port 5000 already in use"
- Change PORT in `backend/.env` to another port (e.g., 5001)

### "Port 5173 already in use"
- Vite will automatically suggest another port
- Or kill the process using that port

### Frontend can't reach backend
- Make sure backend is running on port 5000
- Check browser console for CORS errors

## 🎨 Features to Try

- ✅ Hover over restaurant cards (3D lift effect)
- ✅ Click buttons (satisfying press animation)
- ✅ Search for dishes
- ✅ Filter by cuisine type
- ✅ Add items to cart
- ✅ View cart sidebar

## 📱 Responsive Design

Try resizing your browser window - the design adapts beautifully to all screen sizes!

---

**Enjoy your food ordering experience! 🍔🍕🍜**
