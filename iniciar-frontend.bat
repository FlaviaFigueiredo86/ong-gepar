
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

echo Iniciando o frontend na porta 5173...
call npm run dev -- --port 5173 --strictPort

pause
