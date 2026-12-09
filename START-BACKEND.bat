@echo off
echo ========================================
echo Starting FoodStack Backend Server
echo ========================================
echo.

cd /d "%~dp0backend"

echo Checking database connection...
node test-connection.js

echo.
echo Starting backend server...
echo Backend will run on http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.

npm start

pause
