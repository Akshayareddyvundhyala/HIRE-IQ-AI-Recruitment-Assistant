# Candidate Comparison Page - Fix Verification Guide

## Issue Fixed
The "Failed to fetch" error on the Candidate Comparison page was due to the backend server not running.

## Changes Made

### 1. Backend CORS Configuration (`backend/app/main.py`)
- Updated CORS to allow both `localhost` and `127.0.0.1` origins
- Added support for both ports 5173 (Vite dev) and 3000 (alternative)

```python
allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000"
]
```

### 2. Frontend Error Handling (`frontend/src/services/jobService.js`)
- Improved error messages to clearly indicate when backend is not running
- Added specific handling for network errors
- Better error detection for "Failed to fetch" errors

### 3. Frontend Build
- Successfully built with all changes
- No compilation errors

## Verification Steps

### Step 1: Start Backend Server
```bash
cd backend
# Activate virtual environment (if using one)
# Windows:
.\venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies if needed
pip install -r requirements.txt

# Start the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Expected output:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

### Step 2: Verify Backend is Running
Open browser and visit: `http://127.0.0.1:8000/`

Expected response:
```json
{
  "message": "AI Resume Screening API",
  "version": "1.0.0",
  "status": "active"
}
```

### Step 3: Test Jobs API Endpoint
Visit: `http://127.0.0.1:8000/api/jobs/`

Expected response:
```json
{
  "total": <number>,
  "jobs": [...]
}
```

### Step 4: Start Frontend
```bash
cd frontend
npm run dev
```

Expected output:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 5: Test Candidate Comparison Page

1. Open browser: `http://localhost:5173`
2. Login as recruiter
3. Navigate to: Candidate Comparison (http://localhost:5173/resume-comparison)
4. Check job dropdown:
   - If jobs exist: They should load in dropdown
   - If no jobs: Message "No jobs available. Please create a job first."
   - If backend not running: Error message with clear instructions

## Expected Behavior

### When Backend is Running:
- ✅ Job dropdown loads successfully
- ✅ Existing jobs from database appear in dropdown
- ✅ Can select job and see applicants
- ✅ Can compare two candidates

### When Backend is NOT Running:
- ❌ Clear error message: "Cannot connect to backend server. Please ensure the backend is running at http://127.0.0.1:8000"
- ❌ Error appears in red alert box
- ❌ Console shows detailed error for debugging

### When No Jobs Exist:
- ⚠️ Job dropdown shows only "Select Job"
- ⚠️ Message: "No jobs available. Please create a job first."
- ✅ User can navigate to Job Descriptions page to create jobs

## Troubleshooting

### Error: "Cannot connect to backend server"
**Cause:** Backend server is not running

**Solution:**
```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Error: "No jobs available"
**Cause:** Database has no jobs

**Solution:**
1. Navigate to Job Descriptions page
2. Click "Create New Job"
3. Fill in job details and save
4. Return to Candidate Comparison page

### Error: CORS Error in Console
**Cause:** Frontend origin not allowed

**Solution:** The CORS config has been updated. Restart the backend server.

### Port Already in Use
**Backend (8000):**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8000 | xargs kill -9
```

**Frontend (5173):**
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5173 | xargs kill -9
```

## Database Verification

If you want to verify jobs exist in the database:

```bash
cd backend
python verify_database.py
```

Or query directly:
```sql
SELECT id, title, skills, experience FROM jobs LIMIT 10;
```

## API Endpoints Used

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/jobs/` | GET | Fetch all jobs for dropdown |
| `/api/applicants/job/{job_id}` | GET | Fetch applicants for selected job |
| `/api/comparison/compare` | POST | Compare two candidates |
| `/api/auth/user/{user_id}` | GET | Get candidate name |

## Testing Checklist

- [ ] Backend server starts without errors
- [ ] Frontend dev server starts
- [ ] Can access root endpoint (http://127.0.0.1:8000/)
- [ ] Can access jobs endpoint (http://127.0.0.1:8000/api/jobs/)
- [ ] Login as recruiter works
- [ ] Navigate to Candidate Comparison page
- [ ] Job dropdown loads (or shows appropriate message)
- [ ] Can select a job (if jobs exist)
- [ ] Applicants load for selected job (if applicants exist)
- [ ] Can select two applicants
- [ ] Comparison works and displays results

## Next Steps After Fix

1. Ensure both backend and frontend are running
2. Test the complete workflow:
   - Create a job (if none exist)
   - Have candidates apply to jobs
   - Use Candidate Comparison to compare applicants
3. Verify all error messages are clear and helpful

## Files Modified

1. `backend/app/main.py` - Updated CORS configuration
2. `frontend/src/services/jobService.js` - Improved error handling
3. `frontend/src/pages/recruiter/CandidateComparison/CandidateComparison.js` - Better error messages
4. Frontend rebuilt successfully

## Success Criteria

✅ Build completes without errors
✅ Clear error messages when backend is down
✅ Jobs load correctly when backend is running
✅ No code changes to Feature 1 or Feature 3 logic
✅ No database modifications
✅ No dummy data added
✅ Uses existing job creation functionality
