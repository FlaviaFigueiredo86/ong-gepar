@echo off
title ONG GEPAR - Backend
cd /d "%~dp0"

setlocal DisableDelayedExpansion

if exist "C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot\bin\java.exe" (
    set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot"
    set "PATH=C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot\bin;%PATH%"
)

echo ====================================
echo       ONG GEPAR - BACKEND
echo ====================================
echo.

set "DB_PASSWORD="
set "GEPAR_PASSWORD="

set /p "DB_PASSWORD=Digite a senha do PostgreSQL: "
set /p "GEPAR_PASSWORD=Digite a senha dos protetores: "

if not defined DB_PASSWORD exit /b 1
if not defined GEPAR_PASSWORD exit /b 1

echo.
echo Iniciando o backend...
call mvnw.cmd spring-boot:run

pause
endlocal