@echo off
echo ========================================
echo Creating Test Orders in Database
echo ========================================
echo.

cd /d "%~dp0backend"

echo Creating sample orders...
node create-test-order.js

echo.
echo ========================================
echo Done! Now check "My Orders" in the app
echo ========================================
echo.

pause
