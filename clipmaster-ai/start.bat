@echo off
echo Starting ClipMaster AI...

:: Check for backend dependencies
cd backend
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)
call venv\Scripts\activate
echo Installing backend dependencies...
pip install -r requirements.txt

:: Start Backend in a new window
start cmd /k "title ClipMaster Backend && call venv\Scripts\activate && uvicorn main:app --reload --port 8000"

:: Return to root and go to frontend
cd ..\frontend

:: Install frontend dependencies
echo Installing frontend dependencies...
npm install

:: Start Frontend in a new window
echo Starting frontend development server...
start cmd /k "title ClipMaster Frontend && npm run dev"

echo ClipMaster AI is now starting!
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173
pause
