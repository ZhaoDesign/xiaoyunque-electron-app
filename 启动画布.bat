@echo off
REM 小云雀画布 · Electron 桌面应用启动器
REM 保留此窗口用于查看启动错误；关闭应用即可结束主进程。
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo 未找到 Node.js。请安装 Node.js 20 或更新版本后重试。
  pause
  exit /b 1
)
for /f %%v in ('node -p "Number(process.versions.node.split('.')[0])"') do set NODE_MAJOR=%%v
if %NODE_MAJOR% LSS 20 (
  echo 当前 Node.js 版本低于 20，请升级后重试。
  pause
  exit /b 1
)
if not exist "node_modules\.bin\electron.cmd" (
  echo Electron 依赖未安装。请先在此文件夹中运行 npm install。
  pause
  exit /b 1
)

npm start
if errorlevel 1 pause
