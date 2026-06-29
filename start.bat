@echo off
cd /d "%~dp0"
start http://localhost:5555
python3.12 -m http.server 5555 --directory "dist"
pause
