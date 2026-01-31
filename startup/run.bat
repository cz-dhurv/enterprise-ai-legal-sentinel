@echo off
title AI Legal Sentinel - Startup
color 0A

echo.
echo  ============================================
echo   AI Legal Sentinel for India
echo   Your AI-Powered Contract Lawyer
echo  ============================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

:: Navigate to project directory
cd /d "%~dp0.."

:: Check if node_modules exists
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    call npm install
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] Failed to install dependencies!
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed!
    echo.
)

:: Database Setup
echo [INFO] Setting up Database...
echo Generating Prisma Client...
call npx prisma generate
if %ERRORLEVEL% neq 0 (
    echo [WARNING] Prisma generate failed.
)

echo Ensuring Database Schema...
:: Using db push to sync schema without complex migration history management for this startup script
call npx prisma db push
if %ERRORLEVEL% neq 0 (
    echo [WARNING] Database setup failed.
)

:: Start the development server
echo [INFO] Starting Legal Sentinel...
echo.
echo  Opening in browser: http://localhost:3000
echo  Knowledge Base:     http://localhost:3000/knowledge-base
echo.
echo  Press Ctrl+C to stop the server.
echo.

:: Open browser after a short delay (in background)
start /b cmd /c "timeout /t 5 >nul && start http://localhost:3000"

:: Run the dev server
call npm run dev

pause
