@echo off
title KodAtlas - Flutter Mobil Uygulama
echo ========================================================
echo   KodAtlas - Backend API + Flutter Mobil Baslatiliyor
echo ========================================================
cd /d "%~dp0"

netstat -aon | findstr ":3001 " | findstr "LISTENING" >nul 2>&1
if errorlevel 1 (
  echo Backend REST API sunucusu acik degil, otomatik baslatiliyor (Port 3001)...
  start "KodAtlas REST API" /min cmd /k "cd /d "%~dp0" && node server/index.mjs"
  timeout /t 2 /nobreak >nul
) else (
  echo Backend REST API sunucusu zaten calisiyor (Port 3001).
)

cd /d "%~dp0\mobile_flutter"
flutter run
pause
