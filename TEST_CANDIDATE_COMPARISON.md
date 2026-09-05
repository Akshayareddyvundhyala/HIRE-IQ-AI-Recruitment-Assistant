# Test Plan: Candidate Comparison Page

## Pre-requisites Checklist

- [ ] PostgreSQL database is running
- [ ] Backend environment variables are configured in `backend/.env`
- [ ] Backend dependencies are installed (`pip install -r requirements.txt`)
- [ ] Frontend dependencies are installed (`npm install`)

## Test Scenario 1: Backend Not Running

### Steps:
1. Ensure backend is NOT running
2. Start frontend: `cd frontend && npm run dev`
3. Open: `http://localhost:5173/resume-comparison`
4. Login as recruiter

### Expected Result:
- ❌ Error message: "Cannot connect to backend server. Please ensure the backend is running at http://127.0.0.1:8000"
- ❌ Job dropdown shows "Select Job" only
- ✅ Page layout renders correctly
- ✅ No console errors about React or component issues

### Status: ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## Test Scenario 2: Backend Running, No Jobs

### Steps:
1. Start backend: `cd backend && uvicorn app.main:app --reload`
2. Verify no jobs exist (or delete all jobs)
3. Start frontend: `cd frontend && npm run dev`
4. Open: `http://localhost:5173/resume-comparison`
5. Login as recruiter

### Expected Result:
- ✅ Page loads without errors
- ⚠️ Message: "No jobs available. Please create a job first."
- ✅ Job dropdown shows "Select Job" only
- ✅ No red error alerts

### Status: ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## Test Scenario 3: Backend Running, Jobs Exist

### Steps:
1. Ensure backend is running
2. Create at least one job via Job Description page:
   - Navigate to Job Descriptions
   - Click "Create New Job"
   - Fill in: Title, Skills, Experience, Description
   - Save
3. Navigate to Candidate Comparison page
4. Check job dropdown

### Expected Result:
- ✅ Page loads successfully
- ✅ Job dropdown populates with job titles
- ✅ Can click dropdown and see job names
- ✅ No error messages
- ✅ Console shows: "Jobs fetched successfully: {success: true, data: [...], total: X}"

### Status: ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## Test Scenario 4: Select Job, No Applicants

### Steps:
1. Ensure backend is running
2. Ensure at least one job exists (but no candidates applied)
3. Navigate to Candidate Comparison
4. Select a job from dropdown

### Expected Result:
- ✅ Job selects successfully
- ⚠️ Message: "No applicants found for this job"
- ✅ No applicant cards displayed
- ✅ Compare button disabled

### Status: ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## Test Scenario 5: Select Job, Applicants Exist

### Steps:
1. Ensure backend is running
2. Ensure job exists with applications:
   - Have candidates apply to a job
   - Or use existing applications
3. Navigate to Candidate Comparison
4. Select the job with applicants

### Expected Result:
- ✅ Job selects successfully
- ✅ Applicants load and display
- ✅ Each applicant card shows:
  - Candidate name
  - Application ID
  - Match score
  - ATS score
  - Status badge
- ✅ Checkboxes for selection
- ✅ Selection counter: "Selected Candidates: 0/2"

### Status: ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## Test Scenario 6: Compare Two Candidates

### Steps:
1. Follow Scenario 5 setup
2. Select exactly 2 candidates (click on cards)
3. Click "Compare Candidates" button
4. Wait for comparison result

### Expected Result:
- ✅ Can select first candidate (card highlights)
- ✅ Can select second candidate
- ✅ Cannot select third candidate (max 2)
- ✅ Selection counter shows: "Selected Candidates: 2/2"
- ✅ "Compare Candidates" button enabled
- ✅ Comparison loads (shows spinner)
- ✅ Comparison result displays:
  - Both candidate names
  - Scores for both
  - Matching skills
  - Missing skills
  - Strengths
  - Comparison summary
  - Recommendation

### Status: ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## Test Scenario 7: Navigation & Logout

### Steps:
1. From Candidate Comparison page
2. Test sidebar navigation
3. Test logout

### Expected Result:
- ✅ Can navigate to Dashboard
- ✅ Can navigate to Job Descriptions
- ✅ Can navigate to Candidates
- ✅ Can navigate to Analytics
- ✅ Can navigate to Settings
- ✅ Logout works and redirects to home

### Status: ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## Test Scenario 8: Error Recovery

### Steps:
1. Start with backend running
2. Load Candidate Comparison page
3. Stop backend server
4. Try selecting a job
5. Restart backend
6. Refresh page

### Expected Result:
- ✅ Page loads initially with jobs
- ❌ Error shown when backend stops
- ✅ Clear error message about backend
- ✅ After backend restart and refresh, page works again

### Status: ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## Browser Console Checks

### Open Browser DevTools (F12) and check:

1. **Network Tab:**
   - [ ] Request to `http://127.0.0.1:8000/api/jobs/` - Status 200
   - [ ] Response contains: `{ total: X, jobs: [...] }`
   - [ ] No CORS errors

2. **Console Tab:**
   - [ ] "Jobs fetched successfully" log appears
   - [ ] No React errors
   - [ ] No undefined errors

3. **Application Tab:**
   - [ ] localStorage has 'token' key
   - [ ] localStorage has 'user' key

---

## Quick Verification Commands

### Check Backend Health:
```bash
curl http://127.0.0.1:8000/
```

Expected: `{"message":"AI Resume Screening API","version":"1.0.0","status":"active"}`

### Check Jobs Endpoint:
```bash
curl http://127.0.0.1:8000/api/jobs/
```

Expected: `{"total":X,"jobs":[...]}`

### Check Backend Logs:
Look for:
```
INFO:     127.0.0.1:XXXXX - "GET /api/jobs/ HTTP/1.1" 200 OK
```

---

## Summary

| Scenario | Status | Notes |
|----------|--------|-------|
| Backend Not Running | ⬜ | Should show clear error |
| No Jobs Exist | ⬜ | Should show helpful message |
| Jobs Load Successfully | ⬜ | Dropdown populates |
| No Applicants | ⬜ | Shows appropriate message |
| Applicants Load | ⬜ | Cards display correctly |
| Comparison Works | ⬜ | Full comparison result |
| Navigation | ⬜ | All links work |
| Error Recovery | ⬜ | Handles backend restart |

---

## If Any Test Fails

1. Check backend is running: `http://127.0.0.1:8000/`
2. Check browser console for errors
3. Check backend logs for errors
4. Verify database connection
5. Check network tab for failed requests
6. Verify localStorage has authentication token

---

## Success Criteria

✅ All scenarios pass
✅ Error messages are clear and helpful
✅ No breaking changes to existing features
✅ No database modifications needed
✅ Uses existing API endpoints correctly
