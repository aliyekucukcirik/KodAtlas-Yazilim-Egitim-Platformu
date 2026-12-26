@echo off
title KodAtlas - Full-Stack REST API + SQLite Platformu
echo ========================================================
echo   KodAtlas - Yazilim Dunyasi Interaktif Egitim Platformu
echo   Backend: Node.js + Express REST API + SQLite
echo   Frontend: React + TypeScript + Tailwind CSS
echo ========================================================
cd /d "%~dp0"
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3001 " ^| findstr "LISTENING"') do (
  echo Eski sunucu (PID %%a) kapatiliyor...
  taskkill /F /PID %%a >nul 2>&1
)
if not exist "node_modules" (
  echo Bagimliliklar yukleniyor...
  call npm install
)
if not exist "dist" (
  echo Arayuz derleniyor...
  call npm run build
)
echo.
echo Uygulama aciliyor: http://localhost:3001
echo API Dokumantasyonu: http://localhost:3001/api/docs
echo.
start "" http://localhost:3001
node server/index.mjs
pause
