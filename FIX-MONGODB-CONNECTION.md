# 🔧 MongoDB Connection Error - Solutions

## ❌ Error You're Seeing:
```
Error: querySrv ENOTFOUND _mongodb._tcp.chatbot.vohj2am.mongodb.net
```

## 🎯 What This Means:
Your backend server is running, but it **cannot connect to MongoDB Atlas** (cloud database).

---

## ✅ Solution 1: Check Internet Connection (EASIEST)

### Problem: 
No internet or DNS not working

### Fix:
1. **Check internet** - Open any website
2. **Restart WiFi/Router**
3. **Wait 30 seconds** and try again
4. **Restart backend**: Close terminal, run `START-BACKEND.bat` again

---

## ✅ Solution 2: Fix MongoDB URI (COMMON)

### Problem: 
Wrong database connection string

### Fix:
1. Open: `backend/.env`
2. Check `MONGO_URI` line
3. Should look like:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
   ```

### Current URI in your .env:
```
MONGO_URI=mongodb+srv://deepubaner:Deepu1894@chatbot.vohj2am.mongodb.net/?appName=chatbot
```

### Try this updated URI:
```
MONGO_URI=mongodb+srv://deepubaner:Deepu1894@chatbot.vohj2am.mongodb.net/foodstack?retryWrites=true&w=majority
```

**Steps:**
1. Open `backend/.env`
2. Replace the MONGO_URI line with above
3. Save file
4. Close backend terminal
5. Run `START-BACKEND.bat` again

---

## ✅ Solution 3: Use Different MongoDB Atlas Cluster (RECOMMENDED)

### Problem: 
Old cluster might be deleted or paused

### Fix - Create New Free MongoDB:

1. **Go to**: https://www.mongodb.com/cloud/atlas/register
2. **Sign up** (free account)
3. **Create new cluster** (Free M0 tier)
4. **Create database user**:
   - Username: `foodstack`
   - Password: `FoodStack2024`
   - Save this!
5. **Network Access**: Allow from anywhere (0.0.0.0/0)
6. **Get connection string**:
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the string
7. **Update .env**:
   ```
   MONGO_URI=mongodb+srv://foodstack:FoodStack2024@cluster0.xxxxx.mongodb.net/foodstack?retryWrites=true&w=majority
   ```
   (Replace xxxxx with your cluster ID)
8. **Restart backend**

---

## ✅ Solution 4: Use Local MongoDB (FASTEST FOR TESTING)

### Install MongoDB Locally:

**Option A - MongoDB Community Edition:**

1. **Download**: https://www.mongodb.com/try/download/community
2. **Install** with default settings
3. **Update backend/.env**:
   ```
   MONGO_URI=mongodb://localhost:27017/foodstack
   ```
4. **Restart backend**

**Option B - Use Docker (if you have it):**

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Then update `.env`:
```
MONGO_URI=mongodb://localhost:27017/foodstack
```

---

## ✅ Solution 5: Use Mock Data (TEMPORARY FIX)

### For immediate testing without database:

Create: `backend/mock-data-server.js`

```javascript
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const mockRestaurants = [
  {
    _id: "1",
    name: "Pizza Palace",
    type: "pizza",
    price: 299,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
    description: "Delicious wood-fired pizzas"
  },
  {
    _id: "2",
    name: "Burger Hub",
    type: "burger",
    price: 199,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    description: "Juicy gourmet burgers"
  },
  {
    _id: "3",
    name: "Biryani House",
    type: "biryani",
    price: 249,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
    description: "Authentic hyderabadi biryani"
  }
];

let mockOrders = [];

app.get('/api/restaurants', (req, res) => {
  res.json(mockRestaurants);
});

app.get('/api/restaurants/:id', (req, res) => {
  const r = mockRestaurants.find(r => r._id === req.params.id);
  res.json(r || {});
});

app.post('/api/orders', (req, res) => {
  const order = { _id: Date.now().toString(), ...req.body };
  mockOrders.push(order);
  res.json({ message: "Saved", id: order._id });
});

app.get('/api/orders', (req, res) => {
  res.json(mockOrders);
});

app.post('/api/auth/register', (req, res) => {
  res.json({ message: "Registered successfully" });
});

app.post('/api/auth/login', (req, res) => {
  res.json({ 
    id: "user1", 
    name: req.body.email?.split('@')[0] || "User",
    email: req.body.email,
    role: "user" 
  });
});

app.post('/api/auth/send-otp', (req, res) => {
  res.json({ message: "OTP sent", mobile: req.body.mobile, otp: "1234" });
});

app.post('/api/auth/verify-otp', (req, res) => {
  res.json({ 
    id: "user1", 
    name: req.body.name || "User",
    mobile: req.body.mobile,
    role: "user" 
  });
});

app.listen(5000, () => {
  console.log("🚀 Mock server running at http://localhost:5000");
  console.log("⚠️  Using MOCK DATA (no database required)");
});
```

**Run it:**
```bash
cd backend
node mock-data-server.js
```

**Keep this running instead of regular backend!**

---

## 🔍 How to Check Which Solution Worked:

After trying any solution:

1. **Backend terminal should show**:
   ```
   ✅ MongoDB connected
   🚀 Server running at http://localhost:5000
   ```

2. **Test in browser**:
   Go to: http://localhost:5000/api/restaurants
   
   Should see: Array of restaurants (not error)

3. **Test frontend**:
   Open: http://localhost:5173
   
   Should see: Restaurant cards (not error)

---

## 📊 Which Solution to Try First?

| Solution | Difficulty | Time | Best For |
|----------|-----------|------|----------|
| 1. Check Internet | ⭐ Easy | 1 min | Quick test |
| 2. Fix URI | ⭐⭐ Easy | 2 min | Current setup |
| 3. New MongoDB Atlas | ⭐⭐⭐ Medium | 10 min | Long term |
| 4. Local MongoDB | ⭐⭐⭐⭐ Hard | 20 min | Development |
| 5. Mock Data | ⭐⭐ Easy | 5 min | Testing now |

**Recommendation:** 
- **Testing right now?** → Use Solution 5 (Mock Data)
- **Want real database?** → Use Solution 3 (New MongoDB Atlas)

---

## 🎯 My Recommendation for You:

Since you need to **test the app quickly**, use **Solution 5 (Mock Data)**:

1. Create the `mock-data-server.js` file I provided above
2. Put it in the `backend` folder
3. Close your current backend terminal
4. Run: `node backend/mock-data-server.js`
5. Keep it running
6. Open frontend - it will work!

**Later** you can fix the real MongoDB connection with Solution 2 or 3.

---

## 💡 Want Me to Create Mock Server for You?

Just say "yes" and I'll create the mock-data-server.js file ready to run!

---

## ❓ Still Not Working?

Check these:

1. **Port 5000 already in use?**
   ```
   netstat -ano | findstr :5000
   ```
   Kill the process and try again

2. **Firewall blocking?**
   - Temporarily disable firewall
   - Try again

3. **Wrong Node version?**
   ```
   node --version
   ```
   Should be v14 or higher

---

**Choose the solution that fits your needs! Mock data is fastest for testing! 🚀**
