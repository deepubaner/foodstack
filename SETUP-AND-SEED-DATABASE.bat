@echo off
echo ========================================
echo Setting up FoodStack Database
echo ========================================
echo.

cd /d "%~dp0backend"

echo Step 1: Testing database connection...
node test-connection.js

echo.
echo Step 2: Setting up database...
node setup-database.js

echo.
echo Step 3: Seeding data...
node seed.js

echo.
echo ========================================
echo Database setup complete!
echo ========================================
echo.
echo Now you can:
echo 1. Run START-BACKEND.bat to start backend server
echo 2. Run START-FRONTEND.bat to start frontend
echo.

pause
