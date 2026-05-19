@echo off
echo Starting Intelligent Expense Analyzer...

:: Start Backend in a new window
echo Starting Backend Server...
start "Expense Backend" cmd /k "cd backend && .\venv\Scripts\python.exe -m uvicorn main:app --port 8000"

:: Wait a moment for backend to initialize
timeout /t 3 /nobreak > nul

:: Start Frontend in a new window
echo Starting Frontend Server...
start "Expense Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================================
echo Application is starting! 
echo.
echo 1. Backend: http://localhost:8000
echo 2. Frontend: http://localhost:3000
echo.
echo Keep the new terminal windows open while using the app.
echo ========================================================
pause
