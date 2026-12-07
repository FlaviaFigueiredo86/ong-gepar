@echo off
title ONG GEPAR - Frontend
cd /d "%~dp0"

echo ====================================
echo       ONG GEPAR - FRONTEND
echo ====================================
echo.

if not exist node_modules (
    call npm install
    if errorlevel 1 exit /b 1
)

echo Iniciando o frontend...
call npm run dev

pause