@echo off
start "Backend" cmd /k "cd /d %~dp0server && npm start"
start "Frontend" cmd /k "cd /d %~dp0client && npm run dev"
timeout /t 5
start http://localhost:5173