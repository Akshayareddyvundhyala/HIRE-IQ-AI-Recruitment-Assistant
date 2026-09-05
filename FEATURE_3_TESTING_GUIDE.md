# Feature 3: Candidate Comparison - Testing Guide

## 🧪 Complete Testing Instructions

This guide provides step-by-step instructions to test Feature 3: Candidate Comparison.

---

## ✅ Pre-Testing Checklist

Before testing, ensure your database has:

- [ ] At least 1 job created by a recruiter
- [ ] At least 2 candidates registered
- [ ] At least 2 applications submitted for the same job
- [ ] Recruiter account exists

If missing, create test data:
1. Register a recruiter
2. Login as recruiter
3. Create a job
4. Register 2 candidates
5. Each candidate uploads resume and applies to the job

---

## 🚀 Starting the Application

### Terminal 1: Backend
```bash
cd backend
uvicorn app.main:app --reload
```

Expected output:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

### Terminal 2: Frontend
```bash
cd frontend
npm run dev
```

Expected output:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

---

## 🔐 Test 1: Access Control

### Test 1A: Unauthenticated Access
1. Open browser: `http://localhost:5173/resume-comparison`
2. **Expected:** Redirected to login page
3. **Status:** ✅ Pass / ❌ Fail

### Test 1B: Candidate Access
1. Login as candidate
2. Navigate to: `http://localhost:5173/resume-comparison`
3. **Expected:** Redirected to `/resume-analysis`
4. **Status:** ✅ Pass / ❌ Fail

### Test 1C: Recruiter Access
1. Login as recruiter
2. Navigate to: `http://localhost:5173/resume-comparison`
3. **Expected:** Page loads successfully
4. **Status:** ✅ Pass / ❌ Fail

---

## 🎨 Test 2: UI Elements

### Test 2A: Page Header
- [ ] Page title: "Candidate Comparison"
- [ ] Subtitle: "Compare applicants for the same job..."
- [ ] Layout matches recruiter dashboard style

### Test 2B: Sidebar Navigation
- [ ] Sidebar visible on left
- [ ] "Candidate Comparison" link present
- [ ] Icon: ⚖️ (balance scale)
- [ ] Link is highlighted/active
- [ ] All other links present (Dashboard, Jobs, Candidates, Analytics, Settings)

### Test 2C: Job Selection
- [ ] "Job:" label visible
- [ ] Dropdown showing "Select Job"
- [ ] Dropdown populated with real job titles
- [ ] No hardcoded job names

---

## 📊 Test 3: Job Selection & Applicant Loading

### Test 3A: No Job Selected
1. Load page
2. **Expected:**
   - No applicants shown
   - Message or empty state
3. **Status:** ✅ Pass / ❌ Fail

### Test 3B: Select Job with No Applicants
1. Select a job with 0 applicants
2. **Expected:**
   - Error message: "No applicants found for this job"
   - No applicant cards shown
3. **Status:** ✅ Pass / ❌ Fail

### Test 3C: Select Job with Applicants
1. Select a job with 2+ applicants
2. **Expected:**
   - Applicant cards appear
   - Each card shows:
     - Real candidate name
     - Application ID
     - Match Score
     - ATS Score
     - Status badge
   - "Selected Candidates: 0/2" shown
3. **Status:** ✅ Pass / ❌ Fail

---

## ✔️ Test 4: Candidate Selection

### Test 4A: Select First Candidate
1. Click checkbox on first applicant card
2. **Expected:**
   - Card background changes (purple gradient)
   - Checkbox checked
   - Counter: "Selected Candidates: 1/2"
3. **Status:** ✅ Pass / ❌ Fail

### Test 4B: Select Second Candidate
1. Click checkbox on second applicant card
2. **Expected:**
   - Card background changes
   - Checkbox checked
   - Counter: "Selected Candidates: 2/2"
   - "Compare Candidates" button enabled
3. **Status:** ✅ Pass / ❌ Fail

### Test 4C: Try to Select Third Candidate
1. Try clicking a third candidate
2. **Expected:**
   - Third candidate not selected
   - Still only 2 selected
   - Counter remains: "Selected Candidates: 2/2"
3. **Status:** ✅ Pass / ❌ Fail

### Test 4D: Deselect Candidate
1. Click checkbox on a selected candidate
2. **Expected:**
   - Card returns to normal background
   - Checkbox unchecked
   - Counter decreases
   - "Compare Candidates" button disabled
3. **Status:** ✅ Pass / ❌ Fail

---

## 🔄 Test 5: Compare Button

### Test 5A: Button Disabled State
1. Select 0 or 1 candidate
2. **Expected:**
   - "Compare Candidates" button disabled
   - Cannot click
3. **Status:** ✅ Pass / ❌ Fail

### Test 5B: Button Enabled State
1. Select exactly 2 candidates
2. **Expected:**
   - "Compare Candidates" button enabled
   - Button clickable
3. **Status:** ✅ Pass / ❌ Fail

### Test 5C: Loading State
1. Click "Compare Candidates"
2. **Expected:**
   - Button shows "Comparing..." or loading spinner
   - Button disabled during loading
3. **Status:** ✅ Pass / ❌ Fail

---

## 📊 Test 6: Comparison Results - Structure

### Test 6A: Results Display
1. After comparison completes
2. **Expected:**
   - Comparison result section appears
   - Title: "AI-Assisted Candidate Comparison"
   - Job name displayed
   - Two columns (Candidate A and Candidate B)
3. **Status:** ✅ Pass / ❌ Fail

### Test 6B: Candidate Information
For each candidate column, verify:
- [ ] Real candidate name (not "Candidate A/B" or fake names)
- [ ] Match Score (numeric, 0-100%)
- [ ] ATS Score (numeric, 0-100%)
- [ ] Status badge (applied/shortlisted/rejected)
- [ ] Matching Skills list
- [ ] Missing Skills list
- [ ] Strengths list

### Test 6C: Comparison Summary
- [ ] "Comparison Summary" section visible
- [ ] Summary text is dynamic (contains real candidate names)
- [ ] Summary changes when comparing different candidates
- [ ] NOT hardcoded text

### Test 6D: Recommendation Box
- [ ] "AI-Assisted Recommendation" box present
- [ ] Shows stronger candidate name OR "Both candidates are similar"
- [ ] Disclaimer present: "Final hiring decisions should be made by the recruiter"

---

## 🎯 Test 7: Real Data Verification

### Test 7A: Candidate Names
1. Note the candidate names in comparison
2. Check database: `SELECT name FROM users WHERE id IN (...)`
3. **Expected:**
   - Names match database exactly
   - No fake names like "John Doe", "Candidate A"
4. **Status:** ✅ Pass / ❌ Fail

### Test 7B: Match Scores
1. Note the Match Scores shown
2. Check database: `SELECT match_score FROM applications WHERE id IN (...)`
3. **Expected:**
   - Scores match database exactly
   - Not hardcoded values
4. **Status:** ✅ Pass / ❌ Fail

### Test 7C: ATS Scores
1. Note the ATS Scores shown
2. Check database: `SELECT ats_score FROM applications WHERE id IN (...)`
3. **Expected:**
   - Scores match database exactly
4. **Status:** ✅ Pass / ❌ Fail

### Test 7D: Skills Data
1. Note the matching/missing skills
2. Check database: `SELECT explanation FROM applications WHERE id IN (...)`
3. **Expected:**
   - Skills come from Feature 1 explanation JSON
   - If explanation is NULL, shows message
   - No fake skills generated
4. **Status:** ✅ Pass / ❌ Fail

---

## 🔀 Test 8: Comparison Logic

### Test 8A: Higher Match Score Wins
1. Compare candidates where Candidate A has higher Match Score (>2% difference)
2. **Expected:**
   - Stronger candidate: Candidate A's name
   - Summary mentions Match Score difference
3. **Status:** ✅ Pass / ❌ Fail

### Test 8B: Similar Match Scores, Higher ATS Wins
1. Compare candidates with similar Match Scores (<2% diff) but different ATS Scores
2. **Expected:**
   - Stronger candidate: One with higher ATS Score
   - Summary mentions ATS Score
3. **Status:** ✅ Pass / ❌ Fail

### Test 8C: All Scores Similar
1. Compare candidates with very similar Match and ATS Scores
2. **Expected:**
   - Recommendation: "Both candidates are similar" or mentions manual review
   - Summary suggests recruiter review
3. **Status:** ✅ Pass / ❌ Fail

---

## ⚠️ Test 9: Error Handling

### Test 9A: No Jobs Available
1. Ensure database has no jobs
2. Load comparison page
3. **Expected:**
   - Message: "No jobs available. Create a job first."
   - No error crashes
4. **Status:** ✅ Pass / ❌ Fail

### Test 9B: Less Than 2 Applicants
1. Select job with only 1 applicant
2. **Expected:**
   - Shows 1 applicant card
   - Cannot complete comparison (need 2)
   - Appropriate message
3. **Status:** ✅ Pass / ❌ Fail

### Test 9C: Network Error
1. Stop backend server
2. Try to compare candidates
3. **Expected:**
   - Error message displayed
   - No white screen/crash
   - User-friendly error
4. **Status:** ✅ Pass / ❌ Fail

---

## 📱 Test 10: Responsive Design

### Test 10A: Desktop View
1. View on desktop (1920x1080)
2. **Expected:**
   - Sidebar on left
   - Comparison in two columns
   - All elements visible
3. **Status:** ✅ Pass / ❌ Fail

### Test 10B: Tablet View
1. Resize browser to ~768px width
2. **Expected:**
   - Layout adjusts
   - Still usable
3. **Status:** ✅ Pass / ❌ Fail

### Test 10C: Mobile View
1. Resize to mobile width (~375px)
2. **Expected:**
   - Comparison stacks vertically
   - Sidebar becomes hamburger menu
   - All content accessible
3. **Status:** ✅ Pass / ❌ Fail

---

## 🔌 Test 11: Backend API Testing

### Test 11A: Valid Comparison Request
```bash
curl -X POST http://localhost:8000/api/comparison/compare \
  -H "Content-Type: application/json" \
  -d '{
    "job_id": 1,
    "application_ids": [1, 2]
  }'
```

**Expected Response:**
- Status: 200
- Contains candidate_a, candidate_b, comparison
- All fields populated with real data

### Test 11B: Invalid Job ID
```bash
curl -X POST http://localhost:8000/api/comparison/compare \
  -H "Content-Type: application/json" \
  -d '{
    "job_id": 99999,
    "application_ids": [1, 2]
  }'
```

**Expected Response:**
- Status: 404
- Error: "Job not found"

### Test 11C: Wrong Number of Applications
```bash
curl -X POST http://localhost:8000/api/comparison/compare \
  -H "Content-Type: application/json" \
  -d '{
    "job_id": 1,
    "application_ids": [1]
  }'
```

**Expected Response:**
- Status: 422
- Validation error: "Exactly two application IDs are required"

### Test 11D: Duplicate Applications
```bash
curl -X POST http://localhost:8000/api/comparison/compare \
  -H "Content-Type: application/json" \
  -d '{
    "job_id": 1,
    "application_ids": [1, 1]
  }'
```

**Expected Response:**
- Status: 422
- Validation error: "Application IDs must be different"

---

## 🔄 Test 12: Feature Integration

### Test 12A: Feature 1 Integration
1. Compare two candidates who have Feature 1 explanations
2. **Expected:**
   - Matching skills displayed
   - Missing skills displayed
   - Strengths displayed
   - All from stored explanation
3. **Status:** ✅ Pass / ❌ Fail

### Test 12B: Missing Explanation Handling
1. Compare candidate without Feature 1 explanation
2. **Expected:**
   - Message: "AI explanation is not available for this application"
   - No fake data generated
   - Other candidate's data still shows
3. **Status:** ✅ Pass / ❌ Fail

---

## 🎯 Test 13: Workflow Integration

### Test 13A: Full Recruiter Workflow
1. Login as recruiter
2. Go to Dashboard
3. Click "Candidate Comparison" in sidebar
4. Select a job
5. View applicants (real data)
6. Select 2 candidates
7. Compare
8. View results
9. Go back to Candidate Ranking
10. Make shortlist decision based on comparison

**Expected:** Smooth workflow, no broken links

### Test 13B: Navigation
1. From comparison page, click other sidebar links
2. **Expected:**
   - All links work
   - Can navigate back to comparison
   - No data loss
3. **Status:** ✅ Pass / ❌ Fail

---

## 📋 Test Results Summary

After completing all tests, fill out:

### Passed Tests: ___ / 45

### Critical Issues Found:
1. 
2. 
3. 

### Minor Issues Found:
1. 
2. 
3. 

### Notes:


---

## ✅ Acceptance Criteria

Feature 3 is ready for production when:

- [ ] All access control tests pass
- [ ] Real data is displayed (verified against database)
- [ ] No dummy/mock data appears
- [ ] Comparison logic works correctly
- [ ] Error handling is graceful
- [ ] Frontend builds without errors
- [ ] Backend API validates correctly
- [ ] Feature 1 integration works
- [ ] No existing features are broken
- [ ] Responsive design works

---

## 🐛 Bug Reporting Template

If you find a bug:

```
**Bug Title:** [Short description]

**Test:** [Which test from this guide]

**Steps to Reproduce:**
1. 
2. 
3. 

**Expected Result:**


**Actual Result:**


**Screenshots:**


**Environment:**
- Browser: 
- OS: 
- Backend running: Yes/No
- Database has test data: Yes/No
```

---

## 🎉 Testing Complete

Once all tests pass:
1. Mark this guide as complete
2. Update stakeholders
3. Deploy to production environment
4. Monitor for any issues

**Feature 3 Testing Status:** [ ] Complete  [ ] In Progress  [ ] Issues Found
