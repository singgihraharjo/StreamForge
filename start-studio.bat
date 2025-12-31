@echo off
title Studio Mixer Launcher
color 0A

echo ==================================================
echo   STUDIO MIXER PRO - AUTO LAUNCHER
echo ==================================================
echo.

:: 1. Start RTMP Server in a new window
echo [1/4] Starting RTMP Broadcasting Server...
start "RTMP Server (Node.js)" cmd /k "node rtmp-server.js"

:: 2. Start Laravel Backend
echo [2/4] Starting Laravel Backend...
start "Laravel Backend" cmd /k "php artisan serve"

:: 3. Start Vite (Frontend Assets)
echo [3/4] Starting Vite Asset Server...
start "Vite Frontend" cmd /k "npm run dev"

:: 4. Wait a moment for servers to spin up, then open browser
echo [4/4] Opening Studio Dashboard in 5 seconds...
timeout /t 5 >nul
start http://127.0.0.1:8000/conference

echo.
echo ==================================================
echo   ALL SYSTEMS ONLINE! 
echo   You can minimize these windows, but don't close them.
echo ==================================================
pause
