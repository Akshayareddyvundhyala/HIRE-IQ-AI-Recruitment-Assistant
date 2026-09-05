# Quick Start Guide - AI Resume Screening System

## The Issue
The Candidate Comparison page shows "Failed to fetch" because the backend server is not running.

## Quick Fix (3 Steps)

### 1. Start Backend Server

**Windows:**
```bash
cd backend
start_backend.bat
```

**Linux/Mac:**
```bash
cd backend
chmod +x start_backend.sh
./start_backend.sh
```

**Alternative (any platform):**
```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Wait for this message:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### 2. Verify Backend is Running

**Windows:**
```bash
check_backend.bat
```

**Any platform - Open browser:**
```
http://127.0.0.1:8000/
```

You should see:
```json
{
  "message": "AI Resume Screening API",
  "version": "1.0.0",
  "status": "active"
}
```

### 3. Start Frontend

Open a **new terminal** (keep backend running):

```bash
cd frontend
npm run dev
```

Open browser: `http://localhost:5173`

## Test Candidate Comparison

1. Login as recruiter
2. Go to: Candidate Comparison
3. Job dropdown should now load!

## If Jobs Dropdown is Empty

This means no jobs exist in database. Create one:

1. Navigate to: Job Descriptions page
2. Click: "Create New Job"
3. Fill in:
   - Job Title
   - Required Skills
   - Experience Required
   - Job Description
4. Click: "Save"
5. Return to Candidate Comparison page
6. Job should now appear in dropdown

## Troubleshooting

### Backend won't start
**Error:** `uvicorn: command not found`

**Solution:**
```bash
cd backend
pip install -r requirements.txt
```

### Port 8000 already in use
**Windows:**
```bash
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**Linux/Mac:**
```bash
lsof -ti:8000 | xargs kill -9
```

### CORS Error in Browser Console
**Solution:** Restart backend server (CORS config was updated)

### Database Connection Error
**Solution:** Check PostgreSQL is running and `.env` file has correct credentials:
```
DATABASE_URL=postgresql://username:password@localhost/dbname
```

## System Requirements

- Python 3.8+ with uvicorn installed
- Node.js 16+ with npm
- PostgreSQL database running
- Backend and Frontend running simultaneously

## What Was Fixed

1. ✅ Updated CORS to allow both localhost and 127.0.0.1
2. ✅ Improved error messages in frontend
3. ✅ Frontend build successful
4. ✅ Created helper scripts for starting backend
5. ✅ Created verification script

## Original Code Analysis

- ✅ CandidateComparison.js already uses correct `getJobs()` service
- ✅ jobService.js calls correct endpoint `/api/jobs/`
- ✅ Backend router `/api/jobs/` returns correct format `{ total, jobs }`
- ✅ No changes needed to Feature 1 or Feature 3
- ✅ No database modifications required

## The Root Cause

The error "Failed to fetch" is a browser network error that occurs when:
- Backend server is not running
- Backend is running on different port
- Backend is not accessible from frontend

**Solution:** Simply start the backend server!

## Next Steps

1. Keep backend running: `cd backend && uvicorn app.main:app --reload`
2. Keep frontend running: `cd frontend && npm run dev`
3. Test complete workflow:
   - Create jobs
   - Candidates apply
   - Compare candidates
