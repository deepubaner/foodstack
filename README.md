# 🍕 FOODSTACK - Food Ordering Website

A modern, full-stack food ordering platform with stunning 3D UI/UX effects and food-themed animations.

## ✨ Features

- 🎨 **3D UI/UX Design** - Beautiful glassmorphism with depth effects
- 🍔 **Food-Themed Animations** - Floating food particles and dynamic backgrounds
- 🔐 **User Authentication** - Secure login/signup with bcrypt
- 🛒 **Shopping Cart** - Real-time cart management
- 📱 **Responsive Design** - Works on all devices
- 🎯 **Restaurant Browsing** - Filter by cuisine type
- 💳 **Order Management** - Track your orders

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd foodstack
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../fronted
npm install
```

4. **Setup MongoDB**

Make sure MongoDB is running on `mongodb://localhost:27017/foodstack`

Or update the connection string in `backend/.env`:
```env
MONGO_URI=mongodb://localhost:27017/foodstack
PORT=5000
```

5. **Seed the Database (Optional)**
```bash
cd backend
node seed.js
```

### Running the Application

**Terminal 1 - Start Backend Server:**
```bash
cd backend
npm start
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Start Frontend Dev Server:**
```bash
cd fronted
npm run dev
```
Frontend will run on `http://localhost:5173` (or the port shown in terminal)

## 📁 Project Structure

```
foodstack/
├── backend/
│   ├── controllers/      # Request handlers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── index.js         # Server entry point
│   └── .env             # Environment variables
├── fronted/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # Context providers
│   │   ├── pages/       # Page components
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   └── public/          # Static assets
└── README.md
```

## 🎨 UI Features

### 3D Effects
- **Glassmorphism panels** with backdrop blur
- **3D button animations** with depth shadows
- **Card hover effects** with transform and glow
- **Animated gradients** on overlays

### Food Theme
- **Floating food emojis** background animation
- **Neon glow effects** on headings
- **Dynamic color gradients** inspired by food
- **Smooth transitions** throughout

## 🔧 Technologies Used

### Frontend
- React 19
- React Router DOM
- Axios
- Vite
- CSS3 (Advanced animations)

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- bcryptjs (Password hashing)
- CORS

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant by ID

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders

## 🎯 Default Credentials

After seeding the database, you can use:
- **Email:** test@example.com
- **Password:** password123

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`

### Port Already in Use
- Backend: Change `PORT` in `backend/.env`
- Frontend: Vite will automatically suggest another port

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created with ❤️ for food lovers everywhere!
