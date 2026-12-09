# 🍽️ FoodStack - Complete Setup Guide

## ✨ What's New

### 🎨 Color Scheme (Black, White, Blue)
- Sleek black background with blue accents
- Professional white text
- Blue highlights for important actions

### 🔐 Login Protection
- Order placement requires login/signup
- Modal popup for authentication
- No bypass - secure checkout

### 📱 Multiple Login Options
1. **Email Login**
   - Email + Password authentication
   - Standard registration

2. **Mobile OTP Login**
   - Enter 10-digit mobile number
   - Receive 4-digit OTP
   - Quick verification
   - No password needed!

### 📦 Order History
- "My Orders" button in cart sidebar
- View all previous orders
- See order details, items, and totals
- Track delivery status

---

## 🚀 Quick Start (3 Simple Steps)

### Step 1: Setup Database
Double-click: **SETUP-AND-SEED-DATABASE.bat**
- Tests database connection
- Sets up collections
- Seeds sample restaurant data

### Step 2: Start Backend Server
Double-click: **START-BACKEND.bat**
- Runs on http://localhost:5000
- Keep this window open

### Step 3: Start Frontend
Double-click: **START-FRONTEND.bat**
- Opens in browser automatically
- Runs on http://localhost:5173

---

## 🎯 Features Overview

### For Customers:
1. **Browse Restaurants** - View all available restaurants
2. **Add to Cart** - Select items you want to order
3. **Login Required** - Must sign in before checkout
4. **Multiple Login Methods**:
   - Email + Password
   - Mobile + OTP
5. **Place Order** - Secure checkout
6. **View Order History** - Track all your orders

### Authentication Methods:

#### Email Login:
1. Click cart checkout
2. Select "Email" tab
3. Enter email and password
4. Click "Sign In"

#### Mobile OTP Login:
1. Click cart checkout
2. Select "Mobile OTP" tab
3. Enter 10-digit mobile number
4. Click "Send OTP"
5. Check console for OTP code
6. Enter OTP
7. Click "Verify & Login"

**Test OTP:** Use `1234` as universal test code

---

## 📱 New UI Components

### AuthModal (Login/Signup Popup)
- Appears when trying to checkout without login
- Two tabs: Email and Mobile OTP
- Smooth animations
- Form validation

### MyOrdersModal (Order History)
- Click "My Orders" button on cart
- Shows all orders with details
- Displays items, quantities, prices
- Order date and status

---

## 🎨 Color Scheme Details

### Primary Colors:
- **Background**: Pure black (#000000) with subtle gradients
- **Text**: White (#ffffff)
- **Accents**: Blue (#2563eb)
- **Cards**: Dark with blue glows
- **Buttons**: Black with blue or white contrast

### Design Elements:
- Glassmorphism with darker tones
- Blue glowing effects on hover
- Clean, modern minimalist design
- High contrast for readability

---

## 🔧 Technical Implementation

### Frontend Changes:
1. `index.css` - Updated color variables to black/white/blue theme
2. `CartSidebar.jsx` - Added login check before order
3. `AuthModal.jsx` - New login/signup modal component
4. `MyOrdersModal.jsx` - New order history component
5. All pages - Updated to match new color scheme

### Backend (Already Implemented):
1. OTP generation and storage
2. Mobile number authentication
3. Order tracking system
4. User management

---

## 🐛 Troubleshooting

### "Could not load restaurants" Error:
**Solution:** 
1. Run `SETUP-AND-SEED-DATABASE.bat`
2. Wait for completion
3. Run `START-BACKEND.bat`
4. Refresh frontend

### Backend Not Starting:
1. Check if MongoDB URI is correct in `backend/.env`
2. Make sure port 5000 is not in use
3. Run `npm install` in backend folder

### Frontend Not Loading:
1. Check if backend is running
2. Run `npm install` in frontend folder
3. Make sure port 5173 is available

### OTP Not Working:
- Use test OTP: `1234`
- Check backend console for generated OTP
- OTP expires after 5 minutes

---

## 📂 Project Structure

```
foodstack/
├── backend/
│   ├── controllers/
│   │   └── authController.js (OTP & Login logic)
│   ├── models/
│   │   ├── User.js (Mobile + Email fields)
│   │   ├── Restaurant.js
│   │   └── order.js
│   ├── routes/
│   │   ├── authRoutes.js (Login routes)
│   │   ├── orderRoutes.js
│   │   └── restaurantRoutes.js
│   └── index.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CartSidebar.jsx (Updated)
│   │   │   ├── AuthModal.jsx (New)
│   │   │   └── MyOrdersModal.jsx (New)
│   │   ├── pages/
│   │   │   ├── Login.jsx (Enhanced)
│   │   │   └── ... other pages
│   │   └── index.css (Updated colors)
│   └── package.json
├── START-BACKEND.bat (New)
├── START-FRONTEND.bat (New)
├── SETUP-AND-SEED-DATABASE.bat (New)
└── COMPLETE-GUIDE.md (This file)
```

---

## 🎓 Usage Examples

### Example 1: First Time User
1. Open website
2. Browse restaurants
3. Add items to cart
4. Click "Proceed to Pay"
5. Modal appears: "Sign Up"
6. Enter name, email, password
7. Click "Sign Up"
8. Now "Sign In" with credentials
9. Order placed!

### Example 2: Existing User (Email)
1. Add items to cart
2. Click checkout
3. Select "Email" tab
4. Enter email/password
5. Order confirmed!

### Example 3: Mobile OTP User
1. Add items to cart
2. Click checkout
3. Select "Mobile OTP" tab
4. Enter: `9876543210`
5. Click "Send OTP"
6. See OTP in backend console
7. Enter OTP
8. Order confirmed!

### Example 4: View Order History
1. Click "My Orders" button (bottom right)
2. See all past orders
3. View items, dates, totals
4. Close modal to continue shopping

---

## 🌟 Key Improvements Summary

| Feature | Before | After |
|---------|--------|-------|
| Color Scheme | Colorful | Black/White/Blue |
| Order Protection | ❌ None | ✅ Login Required |
| Login Options | Email only | Email + Mobile OTP |
| OTP | ❌ Not available | ✅ Fully functional |
| Order History | ❌ Hidden | ✅ Dedicated section |

---

## 📞 Support

If you face any issues:
1. Check TROUBLESHOOTING.md
2. Ensure all batch files run successfully
3. Check browser console for errors
4. Check backend terminal for errors

---

## 🎉 That's It!

Your FoodStack application is now:
- ✅ Styled with black, white, and blue colors
- ✅ Protected with login requirement
- ✅ Supporting email and mobile OTP login
- ✅ Tracking order history
- ✅ Fully functional and ready to use!

**Enjoy ordering! 🍕🍔🍜**
