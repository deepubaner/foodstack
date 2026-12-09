# 🚀 FoodStack Deployment Guide

Complete guide to deploy FoodStack to production.

---

## 📋 Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] MongoDB connection working
- [ ] Environment variables configured
- [ ] `.gitignore` includes sensitive files
- [ ] Code pushed to GitHub
- [ ] README.md updated

---

## 🔐 Environment Variables Setup

### Backend (.env)
```env
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
NODE_ENV=production
```

### Frontend (if needed)
```env
VITE_API_URL=https://your-backend-url.com
```

---

## 🌩️ Backend Deployment

### Option 1: Render.com (Recommended - FREE)

1. **Go to** [render.com](https://render.com)
2. **Sign up** with GitHub
3. **Click** "New +" → "Web Service"
4. **Connect** your foodstack repository
5. **Configure:**
   ```
   Name: foodstack-backend
   Region: Choose closest
   Branch: main
   Root Directory: backend
   Runtime: Node
   Build Command: npm install
   Start Command: npm start
   ```
6. **Environment Variables:**
   - Add `MONGO_URI` with your Atlas connection
   - Add `PORT=5000`
7. **Click** "Create Web Service"
8. **Wait** 5-10 minutes for deployment
9. **Copy** the deployment URL (e.g., https://foodstack-backend.onrender.com)

### Option 2: Railway.app (Easy & Fast)

1. **Go to** [railway.app](https://railway.app)
2. **Sign up** with GitHub
3. **Click** "New Project" → "Deploy from GitHub repo"
4. **Select** foodstack repository
5. **Add** environment variables:
   - `MONGO_URI`
   - `PORT`
6. **Railway** auto-detects and deploys!
7. **Get** your backend URL from dashboard

### Option 3: Heroku

1. **Install** Heroku CLI
2. **Login:**
   ```bash
   heroku login
   ```
3. **Create app:**
   ```bash
   cd backend
   heroku create foodstack-backend
   ```
4. **Set environment:**
   ```bash
   heroku config:set MONGO_URI=your_mongo_uri
   ```
5. **Deploy:**
   ```bash
   git push heroku main
   ```

---

## 🎨 Frontend Deployment

### Option 1: Vercel (Recommended - Best for React)

1. **Go to** [vercel.com](https://vercel.com)
2. **Sign up** with GitHub
3. **Click** "Add New..." → "Project"
4. **Import** foodstack repository
5. **Configure:**
   ```
   Framework Preset: Vite
   Root Directory: frontend
   Build Command: npm run build
   Output Directory: dist
   ```
6. **Environment Variables** (if backend URL needed):
   - `VITE_API_URL=https://your-backend-url.com`
7. **Click** "Deploy"
8. **Wait** 2-3 minutes
9. **Your site is live!** (e.g., https://foodstack.vercel.app)

### Option 2: Netlify

1. **Go to** [netlify.com](https://netlify.com)
2. **Sign up** with GitHub
3. **Click** "Add new site" → "Import an existing project"
4. **Connect** to GitHub and select repository
5. **Build settings:**
   ```
   Base directory: frontend
   Build command: npm run build
   Publish directory: frontend/dist
   ```
6. **Environment variables:**
   - Add `VITE_API_URL` if needed
7. **Deploy site**
8. **Custom domain** available in settings

### Option 3: GitHub Pages (Static hosting)

1. **Update** `vite.config.js`:
   ```javascript
   export default defineConfig({
     base: '/foodstack/',
     // ... other config
   })
   ```
2. **Build:**
   ```bash
   cd frontend
   npm run build
   ```
3. **Install** gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```
4. **Add scripts** to package.json:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```
5. **Deploy:**
   ```bash
   npm run deploy
   ```

---

## 🗄️ MongoDB Atlas Setup (Cloud Database)

### Step 1: Create Account
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up (FREE - no credit card)
3. Click "Build a Database"

### Step 2: Create FREE Cluster
1. Choose **M0 FREE** tier
2. Provider: AWS/Google/Azure (any)
3. Region: Closest to your users
4. Cluster Name: foodstack-cluster
5. Click "Create"

### Step 3: Create Database User
1. Security → Database Access
2. Add new user:
   - Username: `foodstack`
   - Password: (generate strong password)
   - Save password securely!
3. Database User Privileges: **Read and write to any database**

### Step 4: Whitelist IP
1. Security → Network Access
2. Add IP Address
3. Choose: **Allow Access from Anywhere** (0.0.0.0/0)
4. Or add your server's IP

### Step 5: Get Connection String
1. Database → Connect
2. Choose "Connect your application"
3. Copy connection string:
   ```
   mongodb+srv://foodstack:<password>@cluster.mongodb.net/
   ```
4. Replace `<password>` with actual password
5. Add database name: `.../foodstack?retryWrites=true`

**Final URI:**
```
mongodb+srv://foodstack:YOUR_PASSWORD@cluster.mongodb.net/foodstack?retryWrites=true&w=majority
```

---

## 🔄 Update Frontend API URL

### If backend and frontend are on different domains:

**frontend/src/App.jsx** and other API calls:

Replace:
```javascript
axios.get("http://localhost:5000/api/restaurants")
```

With:
```javascript
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
axios.get(`${API_URL}/api/restaurants`)
```

Then set in Vercel/Netlify:
```
VITE_API_URL=https://your-backend-url.com
```

---

## ✅ Post-Deployment Checklist

### Backend
- [ ] Server is running (visit /api/restaurants)
- [ ] MongoDB connected successfully
- [ ] CORS configured for frontend domain
- [ ] Environment variables set correctly

### Frontend  
- [ ] Site loads successfully
- [ ] Can fetch restaurants from backend
- [ ] Login/signup works
- [ ] Orders can be placed
- [ ] Images loading correctly

### Database
- [ ] Collections created (restaurants, users, orders)
- [ ] Sample data seeded (optional)
- [ ] Backups configured (optional)

---

## 🐛 Common Deployment Issues

### CORS Errors
**Problem:** Frontend can't access backend

**Solution:** Update backend CORS:
```javascript
// backend/index.js
app.use(cors({
  origin: ['https://your-frontend-url.vercel.app'],
  credentials: true
}));
```

### MongoDB Connection Timeout
**Problem:** Backend can't connect to Atlas

**Solutions:**
1. Check MongoDB user password
2. Verify IP whitelist (0.0.0.0/0)
3. Check connection string format
4. Wait for cluster to fully provision (3-5 min)

### Environment Variables Not Working
**Problem:** Backend shows undefined for env vars

**Solution:**
- Check spelling in deployment platform
- Restart deployment after adding vars
- Verify `.env` file not committed to Git

### Build Fails
**Problem:** "Module not found" or build errors

**Solutions:**
1. Check all dependencies in package.json
2. Clear build cache: `npm run clean` then rebuild
3. Check Node.js version compatibility

---

## 🔍 Testing Deployed App

1. **Backend Health Check:**
   ```
   https://your-backend.com/api/restaurants
   ```
   Should return JSON array

2. **Frontend Test:**
   - Open site
   - Check console for errors (F12)
   - Try logging in
   - Place a test order

3. **Database Test:**
   - Check MongoDB Compass
   - Verify new orders appearing

---

## 📊 Monitoring & Logs

### Render.com
- Dashboard → Your Service → Logs
- Real-time log streaming

### Vercel
- Dashboard → Deployment → Function Logs
- Shows build and runtime logs

### Railway
- Project → Deployments → View Logs
- Automatic log tailing

---

## 🎯 Performance Optimization

### Backend
```javascript
// Enable gzip compression
const compression = require('compression');
app.use(compression());

// Set cache headers
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=300');
  next();
});
```

### Frontend
1. **Code splitting** in React
2. **Lazy load** images
3. **Minify** CSS/JS (Vite does automatically)
4. **Enable** CDN on Vercel/Netlify

---

## 🔐 Security Best Practices

1. **Never commit** `.env` files
2. **Use** strong database passwords
3. **Enable** HTTPS (automatic on Vercel/Render)
4. **Limit** CORS origins to your domain
5. **Keep** dependencies updated
6. **Use** environment variables for all secrets

---

## 📝 Useful Commands

### Check deployment status
```bash
# Vercel
vercel --prod

# Render (via CLI)
render services list

# Heroku
heroku logs --tail
```

### Force redeploy
```bash
# Vercel
vercel --prod --force

# Netlify
netlify deploy --prod

# Render (push to trigger)
git commit --allow-empty -m "Redeploy"
git push
```

---

## 🎉 Congratulations!

Your FoodStack app is now live and accessible worldwide!

**Share your deployment:**
- Frontend: https://your-site.vercel.app
- Backend API: https://your-api.render.com

**Next steps:**
1. Add custom domain
2. Set up monitoring
3. Enable analytics
4. Add payment gateway

---

Need help? Check the main README or open an issue!

**Happy Deploying! 🚀**
