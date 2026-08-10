@echo off
setlocal

cd /d "%~dp0"

title Budget Tracker - Launcher

echo ========================================
echo   Budget Tracker - Starting all apps
echo ========================================
echo.

echo [1/4] Building shared package...
call npm run build -w shared
if errorlevel 1 (
    echo.
    echo ERROR: Failed to build shared package.
    pause
    exit /b 1
)

echo.
echo NOTE: MongoDB must be running before the backend can start.
echo       Local default: mongodb://localhost:27017/budget-tracker
echo       Or set MONGODB_URI in backend\.env (e.g. MongoDB Atlas).
echo.

echo [2/4] Opening Backend terminal  (http://localhost:3001)
start "Budget Tracker - Backend" cmd /k cd /d "%CD%" ^& title Budget Tracker - Backend ^& npm run dev -w backend

echo [3/4] Opening Web App terminal  (http://localhost:3000)
start "Budget Tracker - Web" cmd /k cd /d "%CD%" ^& title Budget Tracker - Web ^& npm run dev -w webApp

echo [4/4] Opening Mobile App terminal (Expo)
start "Budget Tracker - Mobile" cmd /k cd /d "%CD%" ^& title Budget Tracker - Mobile ^& npm run dev -w mobileApp

echo.
echo All terminals launched. Close each window or press Ctrl+C to stop.
echo.
pause

endlocal
