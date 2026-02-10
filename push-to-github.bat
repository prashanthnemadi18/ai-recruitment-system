@echo off
echo ========================================
echo  Push AI Recruitment System to GitHub
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo Step 1: Initializing Git repository...
git init

echo.
echo Step 2: Adding all files...
git add .

echo.
echo Step 3: Creating initial commit...
git commit -m "Initial commit: AI-based Recruitment System with NLP resume analysis"

echo.
echo ========================================
echo  NEXT STEPS:
echo ========================================
echo.
echo 1. Go to: https://github.com/new
echo 2. Create a new repository (name: ai-recruitment-system)
echo 3. DO NOT initialize with README
echo 4. Copy your repository URL
echo.
echo 5. Run these commands (replace YOUR-USERNAME):
echo.
echo    git remote add origin https://github.com/YOUR-USERNAME/ai-recruitment-system.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo ========================================

pause
