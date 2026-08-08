@echo off
echo ========================================
echo    FOODSTACK - Food Ordering Platform
echo ========================================
echo.
echo IMPORTANT: Have you setup the database?
echo.
echo If this is your FIRST TIME running:
echo   1. Close this window
echo   2. Run: setup-database.bat
echo   3. Then run this file again
echo.
echo If database is already setup, press any key to continue...
pause > nul
echo.
echo Starting Backend and Frontend servers...
echo.
echo Please make sure MongoDB is running!
echo.

REM Start backend in a new window
start "FOODSTACK Backend" cmd /k "cd backend && npm start"

REM Wait 3 seconds
timeout /t 3 /nobreak > nul

REM Start frontend in a new window
start "FOODSTACK Frontend" cmd /k "cd fronted && npm run dev"

echo.
echo ========================================
echo Both servers are starting...
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Check the new terminal windows!
echo.
echo Test Credentials:
echo   Email: test@example.com
echo   Password: password123
echo ========================================
pause
