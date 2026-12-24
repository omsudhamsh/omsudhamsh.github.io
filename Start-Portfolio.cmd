@echo off
setlocal
cd /d "%~dp0" || goto failed
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 24 ? 0 : 1)"
if errorlevel 1 (
  echo Install Node.js 24 LTS from https://nodejs.org/ and reopen this file.
  goto failed
)
if not exist "node_modules\.bin\next.cmd" (
  echo Installing portfolio dependencies...
  call npm.cmd ci --no-audit --no-fund
  if errorlevel 1 goto failed
)
if not exist ".env.local" (
  call npm.cmd run setup
  if errorlevel 1 goto failed
)
echo Open http://localhost:3000 when Next.js is ready. Press Ctrl+C to stop.
call npm.cmd run dev -- --hostname localhost --port 3000
if errorlevel 1 goto failed
exit /b 0
:failed
echo Startup failed. Review the message above.
pause
exit /b 1
