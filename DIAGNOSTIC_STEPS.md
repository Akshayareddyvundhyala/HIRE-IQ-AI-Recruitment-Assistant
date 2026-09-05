# Diagnostic Steps for "Failed to fetch" Error

## Current Status

✅ Backend confirmed working at `http://127.0.0.1:8000/api/jobs/`
✅ Returns 4 real jobs from PostgreSQL
❌ Frontend CandidateComparison shows "Failed to fetch"

## Changes Made

Added extensive logging to:
1. `frontend/src/services/jobService.js` - Logs every step of the API call
2. `frontend/src/pages/recruiter/CandidateComparison/CandidateComparison.js` - Logs fetch results
3. Created `frontend/test-api.html` - Standalone test file

## Step 1: Test API from Simple HTML

Open in browser: `file:///path/to/frontend/test-api.html`

OR serve it:
```bash
cd frontend
python -m http.server 3000
```

Then open: `http://localhost:3000/test-api.html`

**Expected Results:**
- ✅ Should show "SUCCESS" with 4 jobs
- If ❌ shows CORS error: Backend CORS needs `file://` or `http://localhost:3000`
- If ❌ shows network error: Backend not running
- If ❌ shows 404: Backend endpoint wrong

## Step 2: Check Browser Console

1. Open CandidateComparison: `http://localhost:5173/resume-comparison`
2. Open DevTools (F12)
3. Go to Console tab
4. Look for logs starting with `[CandidateComparison]` and `[jobService]`

**What to look for:**

### If you see: `[jobService] Response received: Response { status: 200 }`
✅ API call successful
❌ Problem is in response parsing or state update

### If you see: `[jobService] This is a network/CORS error`
❌ CORS issue or backend not accessible from frontend origin

### If you see: `[jobService] Response status: 404`
❌ Endpoint doesn't exist (unlikely since you confirmed it works)

### If you see: No `[jobService]` logs at all
❌ `getJobs()` not being called - check if useEffect runs

## Step 3: Check Network Tab

1. Open DevTools (F12)
2. Go to Network tab
3. Reload page
4. Look for request to `jobs/`

**Check:**
- **Request URL:** Should be `http://127.0.0.1:8000/api/jobs/`
- **Method:** Should be `GET`
- **Status:** Should be `200`
- **Response:** Should show `{"total":4,"jobs":[...]}`

**If Status is:**
- `(failed)` - Network error or CORS
- `200` - API works, problem is in frontend code
- `404` - Wrong URL
- `500` - Backend error

## Step 4: Check CORS in Network Tab

In the failed request, check:
- **Response Headers:** Should have `access-control-allow-origin`
- **Request Headers:** Check `Origin` header value
- **Console:** Look for CORS error message

**CORS Error looks like:**
```
Access to fetch at 'http://127.0.0.1:8000/api/jobs/' from origin 'http://localhost:5173' 
has been blocked by CORS policy
```

## Step 5: Compare with Working Page

1. Open JobDescription: `http://localhost:5173/job-description`
2. Check Network tab - see if jobs API call succeeds
3. If it works there but not in CandidateComparison, the issue is page-specific

## Step 6: Test Direct API Call from Console

Open browser console on CandidateComparison page and run:

```javascript
fetch('http://127.0.0.1:8000/api/jobs/', {
  method: 'GET',
  headers: {'Content-Type': 'application/json'}
})
.then(r => r.json())
.then(d => console.log('Direct test result:', d))
.catch(e => console.error('Direct test error:', e));
```

**If this works:** Problem is in React component
**If this fails:** Problem is browser/network/CORS

## Common Issues and Fixes

### Issue 1: CORS Error
**Symptom:** Console shows "blocked by CORS policy"

**Check backend CORS:** `backend/app/main.py` should have:
```python
allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
```

**Fix:** Restart backend after changing CORS

### Issue 2: Mixed Localhost/127.0.0.1
**Symptom:** Page at `localhost:5173` calling `127.0.0.1:8000`

**Note:** These are different origins! Browser treats them separately.

**Options:**
1. Use same for both (both localhost or both 127.0.0.1)
2. Add both to CORS allowed origins (already done)

### Issue 3: Frontend Not Connected to Backend
**Symptom:** Test HTML works, but React app doesn't

**Check:** Are you running dev server?
```bash
cd frontend
npm run dev
```

**Not:**
```bash
cd frontend
npm run build
# Then manually opening dist/index.html
```

### Issue 4: Authentication Required
**Symptom:** API returns 401

**Check:** Does jobs endpoint require auth?
Look in `backend/app/routers/jobs.py` for `Depends(get_current_user)` or similar

**Fix:** If requires auth, add token to request headers

### Issue 5: Cached Old Code
**Symptom:** Changes not appearing

**Fix:**
```bash
# Clear browser cache
Ctrl+Shift+Delete

# Or hard reload
Ctrl+Shift+R

# Or disable cache in DevTools
F12 > Network tab > "Disable cache" checkbox
```

## Expected Console Output (Success)

```
[CandidateComparison] Starting fetchJobs...
[CandidateComparison] API will call: http://127.0.0.1:8000/api/jobs/
[jobService] getJobs called
[jobService] API_BASE_URL: http://127.0.0.1:8000/api
[jobService] Full URL will be: http://127.0.0.1:8000/api/jobs/
[jobService] Making fetch request...
[jobService] Response received: Response {...}
[jobService] Response status: 200
[jobService] Response ok: true
[jobService] Response data: {total: 4, jobs: Array(4)}
[jobService] data.total: 4
[jobService] data.jobs length: 4
[jobService] Returning result: {success: true, data: Array(4), total: 4}
[CandidateComparison] Raw result from getJobs(): {success: true, data: Array(4), total: 4}
[CandidateComparison] result.data: Array(4)
[CandidateComparison] Number of jobs: 4
[CandidateComparison] Successfully loaded 4 jobs
```

## Expected Console Output (CORS Error)

```
[CandidateComparison] Starting fetchJobs...
[CandidateComparison] API will call: http://127.0.0.1:8000/api/jobs/
[jobService] getJobs called
[jobService] API_BASE_URL: http://127.0.0.1:8000/api
[jobService] Full URL will be: http://127.0.0.1:8000/api/jobs/
[jobService] Making fetch request...

Access to fetch at 'http://127.0.0.1:8000/api/jobs/' from origin 'http://localhost:5173' 
has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present

[jobService] ERROR caught:
[jobService] Error type: TypeError
[jobService] Error message: Failed to fetch
[jobService] This is a network/CORS error
```

## Expected Console Output (Backend Down)

```
[CandidateComparison] Starting fetchJobs...
[CandidateComparison] API will call: http://127.0.0.1:8000/api/jobs/
[jobService] getJobs called
[jobService] API_BASE_URL: http://127.0.0.1:8000/api
[jobService] Full URL will be: http://127.0.0.1:8000/api/jobs/
[jobService] Making fetch request...

GET http://127.0.0.1:8000/api/jobs/ net::ERR_CONNECTION_REFUSED

[jobService] ERROR caught:
[jobService] Error type: TypeError
[jobService] Error message: Failed to fetch
[jobService] This is a network/CORS error
```

## Next Steps

1. Run the diagnostic steps above
2. Check console logs
3. Check network tab
4. Identify which scenario matches
5. Apply the corresponding fix

## Report Back

When reporting the issue, include:
1. Screenshot of Console tab with `[jobService]` logs
2. Screenshot of Network tab showing the jobs request
3. Which scenario from above matches your situation
