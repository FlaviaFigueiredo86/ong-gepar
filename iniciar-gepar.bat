
@echo off
title ONG GEPAR - Inicializador
cd /d "%~dp0"

echo ====================================
echo        ONG GEPAR - SISTEMA
echo ====================================
echo.

echo Iniciando o backend...
start "ONG GEPAR - Backend" "%~dp0iniciar-backend.bat"

echo Aguardando a conexao com a API...

powershell -NoProfile -Command "$ok=$false; for($i=0;$i -lt 150;$i++){try{$r=Invoke-WebRequest -Uri 'http://localhost:8080/api/animais' -UseBasicParsing -TimeoutSec 3; if($r.StatusCode -eq 200){$ok=$true;break}}catch{}; Start-Sleep -Seconds 2}; if($ok){exit 0}else{exit 1}"

if errorlevel 1 (
    echo Erro: o backend nao respondeu.
    pause
    exit /b 1
)

echo Backend conectado com sucesso!
echo.
echo Iniciando o frontend...

start "ONG GEPAR - Frontend" "%~dp0iniciar-frontend.bat"

echo Aguardando o frontend...

powershell -NoProfile -Command "$ok=$false; for($i=0;$i -lt 60;$i++){try{$r=Invoke-WebRequest -Uri 'http://localhost:5173/' -UseBasicParsing -TimeoutSec 3; if($r.StatusCode -eq 200){$ok=$true;break}}catch{}; Start-Sleep -Seconds 2}; if($ok){exit 0}else{exit 1}"

if errorlevel 1 (
    echo Erro: o frontend nao respondeu.
    pause
    exit /b 1
)

echo.
echo Sistema iniciado com sucesso!
start "" "http://localhost:5173/#/"

exit
