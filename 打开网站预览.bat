@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist "build\client\index.html" (
  echo [JICHANGX] 未检测到构建产物，正在执行 npm run build ...
  call npm run build
)
echo [JICHANGX] 正在启动本地静态预览服务器 http://127.0.0.1:4173/ ...
start "" "http://127.0.0.1:4173/"
node scripts/preview-server.mjs
pause
