@echo off
echo ========================================
echo    FOODSTACK - Database Setup
echo ========================================
echo.
echo This will:
echo  1. Clear existing data
echo  2. Add 24 food items
echo  3. Create test user accounts
echo.
echo Make sure MongoDB is running!
echo.
pause

cd backend
call npm run setup

echo.
echo ========================================
echo    Setup Complete!
echo ========================================
echo.
echo Test Credentials:
echo.
echo User Account:
echo   Email: test@example.com
echo   Password: password123
echo.
echo Admin Account:
echo   Email: admin@foodstack.com
echo   Password: admin123
echo.
echo You can now start the application!
echo.
pause
