@echo off
title Restaurant Food Delivery App
color 0A

echo.
echo  ==========================================
echo    Restaurant Food Delivery App Launcher
echo  ==========================================
echo.

:: Set Node path
SET PATH=C:\Program Files\nodejs;%PATH%

:: Kill anything on ports 4000, 5173, 5174
echo  [*] Clearing old processes...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":4000" 2^>nul') do taskkill /PID %%a /F >nul 2>&1
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":5173" 2^>nul') do taskkill /PID %%a /F >nul 2>&1
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":5174" 2^>nul') do taskkill /PID %%a /F >nul 2>&1

timeout /t 2 /nobreak > nul

:: Start Backend
echo  [1/3] Starting Backend (port 4000)...
start "Backend - Port 4000" cmd /k "SET PATH=C:\Program Files\nodejs;%%PATH%% && cd /d "%~dp0backend" && node server.js"

timeout /t 5 /nobreak > nul

:: Start Frontend
echo  [2/3] Starting Frontend (port 5173)...
start "Frontend - Port 5173" cmd /k "SET PATH=C:\Program Files\nodejs;%%PATH%% && cd /d "%~dp0frontend\frontend" && npm run dev"

timeout /t 3 /nobreak > nul

:: Start Admin
echo  [3/3] Starting Admin (port 5174)...
start "Admin - Port 5174" cmd /k "SET PATH=C:\Program Files\nodejs;%%PATH%% && cd /d "%~dp0admin" && npm run dev"

timeout /t 6 /nobreak > nul

:: Open browser
echo  [*] Opening browser...
start http://localhost:5173
start http://localhost:5174

echo.
echo  ==========================================
echo   All servers are running!
echo.
echo   Customer Site : http://localhost:5173
echo   Admin Panel   : http://localhost:5174
echo   Backend API   : http://localhost:4000
echo  ==========================================
echo.
echo  IMPORTANT: 3 black windows khule hain
echo  Unhe band mat karna - site band ho jaayegi
echo.
pause
