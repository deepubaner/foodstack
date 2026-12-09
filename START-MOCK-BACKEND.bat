@echo off
color 0E
echo ========================================
echo   🎭 Starting MOCK Backend Server
echo ========================================
echo.
echo This server uses IN-MEMORY data
echo No MongoDB connection needed!
echo.
echo Perfect for testing when:
echo   - MongoDB is not connected
echo   - Internet is not available
echo   - You want to test quickly
echo.
echo Press any key to start...
pause >nul

cd /d "%~dp0backend"

echo.
echo Starting mock server...
echo.

node mock-data-server.js

pause
