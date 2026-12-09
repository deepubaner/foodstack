# 🔍 Debug Guide: Orders Not Showing

## Problem: "My Orders" button shows no orders

### Quick Fix Steps:

## Step 1: Check Backend Server
**Is backend running?**
```
Look for backend terminal window
Should show: "✅ MongoDB connected"
Should show: "🚀 Server running at http://localhost:5000"
```

**Not running?**
- Double-click `START-BACKEND.bat`
- Wait for "MongoDB connected" message

---

## Step 2: Create Test Orders
**Run this to add sample orders:**
```
Double-click: CREATE-TEST-ORDERS.bat
```

This will:
- Connect to database
- Create 3 sample orders
- Show order details in console

---

## Step 3: Check Frontend
**Browser Console (Press F12):**

1. Click "My Orders" button
2. Look for console messages:
   - "Orders fetched: [...]" ✅ Good
   - "Failed to fetch orders" ❌ Problem

---

## Step 4: Place a Real Order
**To test the full flow:**

1. **Login first:**
   - Click cart checkout
   - Login with email or mobile OTP
   
2. **Add items to cart:**
   - Browse restaurants
   - Click "Add to Cart" on any item
   
3. **Place order:**
   - Open cart sidebar
   - Click "Proceed to Pay"
   - Confirm order
   
4. **Check orders:**
   - Click "My Orders" button
   - Should now show your order!

---

## Common Issues & Solutions:

### Issue 1: Backend Not Running
**Symptoms:**
- Orders not loading
- Error: "Could not load orders"
- Console: Connection refused

**Solution:**
```
1. Double-click START-BACKEND.bat
2. Wait 5 seconds
3. Refresh browser
4. Try "My Orders" again
```

---

### Issue 2: Database Empty
**Symptoms:**
- "No orders yet" message
- Backend running but orders empty

**Solution:**
```
Option A - Create Test Orders:
   Double-click: CREATE-TEST-ORDERS.bat

Option B - Place Real Order:
   1. Login to website
   2. Add items to cart
   3. Checkout
   4. Check "My Orders"
```

---

### Issue 3: API Endpoint Wrong
**Symptoms:**
- 404 Not Found error
- Orders not fetching

**Solution:**
The app now tries both:
1. Local: http://localhost:5000/api/orders
2. Remote: https://foodstack-backend-x95p.onrender.com/api/orders

**Verify backend routes:**
```
backend/routes/orderRoutes.js should have:
- GET  /api/orders (fetch all)
- POST /api/orders (create new)
```

---

### Issue 4: CORS Error
**Symptoms:**
- Console: "CORS policy blocked"
- Backend running but orders not loading

**Solution:**
Check `backend/index.js`:
```javascript
app.use(cors()); // Should be present
```

---

### Issue 5: Order Model Issue
**Symptoms:**
- Orders save but don't show
- Validation errors

**Check order structure:**
```javascript
{
  items: [
    { name: "Pizza", qty: 2, price: 299 }
  ],
  total: 598,
  date: "2024-12-03T10:00:00.000Z"
}
```

---

## Verification Checklist:

- [ ] Backend server running (port 5000)
- [ ] MongoDB connected successfully
- [ ] Frontend running (port 5173)
- [ ] Logged in to website
- [ ] At least 1 order in database
- [ ] Browser console showing no errors
- [ ] "My Orders" button visible in cart

---

## Test Commands:

### Check if backend is responding:
Open browser, go to:
```
http://localhost:5000/api/orders
```
Should show: `[]` or `[{...order data...}]`

### Check restaurants API:
```
http://localhost:5000/api/restaurants
```
Should show restaurant list

---

## Still Not Working?

### Full Reset Process:

1. **Close all terminals**
   - Backend server
   - Frontend server

2. **Reset database:**
   ```
   Double-click: SETUP-AND-SEED-DATABASE.bat
   ```

3. **Create test orders:**
   ```
   Double-click: CREATE-TEST-ORDERS.bat
   ```

4. **Restart servers:**
   ```
   Double-click: START-BACKEND.bat
   Double-click: START-FRONTEND.bat
   ```

5. **Test in browser:**
   - Go to http://localhost:5173
   - Click "My Orders" button
   - Should now show 3 test orders!

---

## Expected Behavior:

### When "My Orders" is clicked:

1. **Loading State:**
   - Shows "📦 Loading your orders..."
   
2. **If No Orders:**
   - Shows "🛒 No orders yet"
   - Message: "Start ordering to see your history here!"
   
3. **If Orders Exist:**
   - Shows list of all orders
   - Each order displays:
     - Order ID (last 6 digits)
     - Date and time
     - Items with quantities
     - Total amount
     - Status badge
     - Item count

---

## Real-World Flow Test:

```
START
  ↓
1. Backend running? ✅
  ↓
2. Frontend running? ✅
  ↓
3. User logged in? ✅
  ↓
4. Add items to cart ✅
  ↓
5. Click "Proceed to Pay" ✅
  ↓
6. Order placed successfully ✅
  ↓
7. Click "My Orders" ✅
  ↓
8. Order should appear! 🎉
```

---

## Console Debug Messages:

**What you should see in browser console:**

```javascript
// When clicking "My Orders"
"Placing order: { items: [...], total: 697, date: '...' }"

// After successful order
"Order placed successfully: { message: 'Saved', id: '...' }"

// When viewing orders
"Orders fetched: [ {...order1...}, {...order2...} ]"
```

---

## Need More Help?

1. **Check backend terminal** - Any error messages?
2. **Check browser console (F12)** - Any red errors?
3. **Verify .env file** - Is MONGO_URI correct?
4. **Test backend directly** - Visit http://localhost:5000/api/orders
5. **Run CREATE-TEST-ORDERS.bat** - Adds sample data

---

## Success Indicators:

✅ Backend shows: "✅ MongoDB connected"
✅ Frontend loads restaurants
✅ Can add items to cart
✅ Can login/signup
✅ Order placement shows success message
✅ "My Orders" displays order list
✅ Each order shows correct details

If all ✅ then system is working perfectly!

---

**Still stuck? Make sure:**
- Database has orders (`CREATE-TEST-ORDERS.bat`)
- Backend is running (`START-BACKEND.bat`)
- You're logged in
- Browser cache is cleared (Ctrl+Shift+R)
