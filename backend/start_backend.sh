#!/bin/bash

echo "Starting AI Resume Screening Backend..."
echo ""
echo "Checking Python environment..."

# Check if virtual environment exists
if [ -d "venv" ]; then
    echo "Activating virtual environment..."
    source venv/bin/activate
else
    echo "Warning: Virtual environment not found at venv/"
    echo "Using system Python..."
fi

echo ""
echo "Starting FastAPI server on http://127.0.0.1:8000"
echo ""
echo "Press CTRL+C to stop the server"
echo ""

uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
