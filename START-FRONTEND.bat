@echo off
echo ========================================
echo Starting FoodStack Frontend
echo ========================================
echo.

cd /d "%~dp0frontend"

echo Starting React development server...
echo Frontend will open in browser automatically
echo.
echo Press Ctrl+C to stop the server
echo.

npm run dev

pause
