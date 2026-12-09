@echo off
color 0A
title FoodStack - Complete Startup

echo.
echo ========================================
echo    🍽️  FOODSTACK COMPLETE STARTUP
echo ========================================
echo.
echo This will start:
echo   1. Backend Server (Port 5000)
echo   2. Frontend App (Port 5173)
echo.
echo Press any key to continue...
pause >nul

echo.
echo [1/3] Starting Backend Server...
cd /d "%~dp0backend"
start "FoodStack Backend" cmd /k "echo Backend Server Starting... & npm start"

timeout /t 3 /nobreak >nul

echo [2/3] Waiting for backend to initialize...
timeout /t 5 /nobreak >nul

echo [3/3] Starting Frontend...
cd /d "%~dp0frontend"
start "FoodStack Frontend" cmd /k "echo Frontend Starting... & npm run dev"

echo.
echo ========================================
echo     ✅ FOODSTACK IS STARTING!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Both servers are starting in separate windows.
echo Please wait 10-15 seconds for everything to load.
echo.
echo The browser will open automatically!
echo.
echo Press any key to exit this window...
pause >nul
