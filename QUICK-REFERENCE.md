# 📋 Quick Reference Card

## 🚀 Start Commands

### Windows (Easy Way)
```bash
# Install dependencies (first time only)
install-dependencies.bat

# Start both servers
start-foodstack.bat
```

### Manual Start
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd fronted
npm run dev
```

---

## 🌐 URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |
| MongoDB | mongodb://localhost:27017 |

---

## 📁 Project Structure

```
foodstack/
├── backend/
│   ├── controllers/     # Business logic
│   ├── models/         # Database schemas
│   ├── routes/         # API endpoints
│   ├── index.js        # Server entry
│   └── .env            # Config
├── fronted/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/      # Page views
│   │   ├── context/    # State management
│   │   └── App.jsx     # Main app
│   └── public/         # Static files
└── README.md
```

---

## 🔌 API Endpoints

### Authentication
```
POST /api/auth/register    - Create account
POST /api/auth/login       - User login
POST /api/auth/admin/login - Admin login
```

### Restaurants
```
GET  /api/restaurants      - List all
GET  /api/restaurants/:id  - Get one
```

### Orders
```
POST /api/orders           - Create order
GET  /api/orders           - List orders
```

---

## 🎨 Key Features

### UI Components
- ✨ 3D Glassmorphism cards
- 🎯 Animated buttons with depth
- 🌊 Floating food particles
- 💫 Neon glow effects
- 🎭 Smooth transitions

### Functionality
- 🔐 User authentication
- 🛒 Shopping cart
- 🔍 Search & filter
- 📱 Responsive design
- 💳 Order management

---

## 🎯 CSS Classes

### Buttons
```css
.btn-3d              /* Primary red button */
.btn-3d-secondary    /* Dark secondary button */
.btn-3d-blue         /* Blue accent button */
```

### Containers
```css
.glass-panel         /* Glassmorphism panel */
.glass-navbar        /* Sticky navbar */
.card-3d             /* 3D card effect */
```

### Inputs
```css
.glass-input         /* Styled input field */
.glass-select        /* Styled dropdown */
```

### Effects
```css
.neon-glow           /* Red neon text */
.neon-glow-blue      /* Blue neon text */
.floating            /* Floating animation */
```

---

## 🔧 Common Commands

### Install Dependencies
```bash
npm install          # Install packages
npm install --force  # Force install
```

### Start Servers
```bash
npm start            # Backend
npm run dev          # Frontend (Vite)
```

### Database
```bash
mongod               # Start MongoDB
mongo                # MongoDB shell
node seed.js         # Seed database
```

### Debugging
```bash
npm cache clean --force    # Clear npm cache
rm -rf node_modules        # Remove packages
```

---

## 🐛 Quick Fixes

### Backend won't start
```bash
# Check MongoDB is running
net start MongoDB    # Windows
brew services start mongodb-community  # Mac
```

### Port in use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Login not working
1. Check backend is running
2. Check MongoDB is connected
3. Open browser console (F12)
4. Look for errors

### Styles not loading
1. Clear browser cache (Ctrl+Shift+R)
2. Check console for errors
3. Restart Vite dev server

---

## 📦 Dependencies

### Backend
- express - Web framework
- mongoose - MongoDB ODM
- bcryptjs - Password hashing
- cors - Cross-origin requests
- dotenv - Environment variables

### Frontend
- react - UI library
- react-router-dom - Routing
- axios - HTTP client
- vite - Build tool

---

## 🎨 Color Palette

```css
Primary Red:    #ff3344
Dark Red:       #dd1c2d
Shadow Red:     #b31d2b
Accent Blue:    #00c6ff
Accent Green:   #00ff87
Accent Purple:  #9f5fef
Text Main:      #f5f5f7
Text Muted:     #a1a1aa
```

---

## 🔑 Environment Variables

### backend/.env
```env
MONGO_URI=mongodb://localhost:27017/foodstack
PORT=5000
```

---

## 📱 Responsive Breakpoints

```css
Mobile:     < 768px
Tablet:     768px - 1024px
Desktop:    > 1024px
```

---

## 🎯 Testing Checklist

- [ ] MongoDB running
- [ ] Backend started (port 5000)
- [ ] Frontend started (port 5173)
- [ ] Can access login page
- [ ] Can create account
- [ ] Can login
- [ ] Can browse restaurants
- [ ] Can add to cart
- [ ] Can view cart
- [ ] Buttons have 3D effect
- [ ] Cards lift on hover
- [ ] Search works
- [ ] Filter works

---

## 📞 Support Files

- `README.md` - Full documentation
- `START.md` - Step-by-step guide
- `TROUBLESHOOTING.md` - Problem solutions
- `QUICK-REFERENCE.md` - This file

---

**Happy Coding! 🚀**
