# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### 1. MongoDB Connection Error

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`

**Solutions:**

**Windows:**
```bash
# Check if MongoDB service is running
net start | findstr MongoDB

# Start MongoDB service
net start MongoDB

# Or start manually
mongod
```

**Mac:**
```bash
# Start MongoDB
brew services start mongodb-community

# Or manually
mongod --config /usr/local/etc/mongod.conf
```

**Linux:**
```bash
# Start MongoDB
sudo systemctl start mongod

# Check status
sudo systemctl status mongod
```

---

### 2. Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**

**Windows:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or for port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

**Alternative:** Change the port in `backend/.env`:
```env
PORT=5001
```

---

### 3. Login Not Working

**Issue:** Can't login or register

**Checklist:**
1. ✅ Backend server is running on port 5000
2. ✅ MongoDB is connected (check backend terminal)
3. ✅ No CORS errors in browser console (F12)

**Test Backend:**
```bash
# Test if backend is responding
curl http://localhost:5000/

# Should return: "Zomato Backend Running"
```

**Check Browser Console:**
- Press F12 in browser
- Look for red errors
- Common issues:
  - `ERR_CONNECTION_REFUSED` → Backend not running
  - `CORS error` → Backend CORS not configured
  - `401 Unauthorized` → Wrong credentials

---

### 4. Frontend Not Loading

**Error:** Blank page or "Cannot GET /"

**Solutions:**

1. **Check if Vite dev server is running:**
```bash
cd fronted
npm run dev
```

2. **Clear cache and reinstall:**
```bash
cd fronted
rm -rf node_modules package-lock.json
npm install
npm run dev
```

3. **Check browser console (F12)** for errors

---

### 5. Images Not Loading

**Issue:** Restaurant images showing broken

**Solution:**
- Images should be in `fronted/public/` folder
- Or use full URLs in database
- Check browser console for 404 errors

---

### 6. npm install Fails

**Error:** Various npm errors during installation

**Solutions:**

1. **Clear npm cache:**
```bash
npm cache clean --force
```

2. **Delete node_modules and reinstall:**
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd ../fronted
rm -rf node_modules package-lock.json
npm install
```

3. **Update npm:**
```bash
npm install -g npm@latest
```

4. **Use different registry (if slow):**
```bash
npm config set registry https://registry.npmjs.org/
```

---

### 7. CORS Errors

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**

Check `backend/index.js` has CORS enabled:
```javascript
const cors = require('cors');
app.use(cors());
```

If still having issues, specify origin:
```javascript
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

---

### 8. Styles Not Applying

**Issue:** Page looks broken, no colors/styling

**Solutions:**

1. **Check if CSS files are imported:**
   - `fronted/src/main.jsx` should import `index.css`
   - Components should have proper className

2. **Clear browser cache:**
   - Press Ctrl+Shift+R (Windows)
   - Press Cmd+Shift+R (Mac)

3. **Check browser console** for CSS loading errors

---

### 9. Can't Create Account

**Issue:** Registration fails

**Possible Causes:**

1. **Email already exists:**
   - Try different email
   - Or check MongoDB: `db.users.find()`

2. **Password too short:**
   - Use at least 6 characters

3. **Backend validation error:**
   - Check backend terminal for error messages

---

### 10. Cart Not Working

**Issue:** Items not adding to cart

**Solutions:**

1. **Check CartContext is wrapping app:**
   - Look in `fronted/src/main.jsx`
   - Should have `<CartProvider>` wrapper

2. **Check browser console** for errors

3. **Clear localStorage:**
```javascript
// In browser console (F12)
localStorage.clear();
location.reload();
```

---

## Debugging Tips

### Check Backend Status
```bash
# In backend terminal, you should see:
✅ MongoDB connected
🚀 Server running at http://localhost:5000
```

### Check Frontend Status
```bash
# In frontend terminal, you should see:
VITE v7.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

### Browser Developer Tools
- Press **F12** to open
- **Console tab:** See JavaScript errors
- **Network tab:** See API requests
- **Application tab:** Check localStorage

### Test API Endpoints
```bash
# Test backend is running
curl http://localhost:5000/

# Test restaurants endpoint
curl http://localhost:5000/api/restaurants
```

---

## Still Having Issues?

1. **Check all terminals** for error messages
2. **Read error messages carefully** - they usually tell you what's wrong
3. **Google the exact error message**
4. **Check Node.js version:** `node --version` (should be v14+)
5. **Check npm version:** `npm --version`

---

## Clean Restart

If nothing works, try a complete clean restart:

```bash
# 1. Stop all servers (Ctrl+C in terminals)

# 2. Clean backend
cd backend
rm -rf node_modules package-lock.json
npm install

# 3. Clean frontend
cd ../fronted
rm -rf node_modules package-lock.json
npm install

# 4. Restart MongoDB
# (See MongoDB section above)

# 5. Start backend
cd ../backend
npm start

# 6. Start frontend (in new terminal)
cd fronted
npm run dev
```

---

**Good luck! 🍀**
