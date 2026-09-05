@echo off
echo Starting AI Resume Screening Backend...
echo.
echo Checking Python environment...

REM Check if virtual environment exists
if exist venv\Scripts\activate.bat (
    echo Activating virtual environment...
    call venv\Scripts\activate.bat
) else (
    echo Warning: Virtual environment not found at venv\
    echo Using system Python...
)

echo.
echo Starting FastAPI server on http://127.0.0.1:8000
echo.
echo Press CTRL+C to stop the server
echo.

uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

pause
