# Role-Based Route Protection - Testing Guide

## How to Test the Implementation

### Setup
1. Start the backend server: `cd backend && python -m uvicorn app.main:app --reload`
2. Start the frontend: `cd frontend && npm start`
3. Make sure you have test accounts for all three roles:
   - Candidate account
   - Recruiter account
   - Admin account

---

## Test 0: Login Page History Behavior (NEW)

### Test Login Page Does NOT Appear in History
1. Go to `http://localhost:3000/`
2. Click "Login" or navigate to `/login`
3. Login with any role (candidate, recruiter, or admin)
4. ✅ Should redirect to role-specific dashboard
5. Press browser **Back** button
   - ✅ Should go to Home page (`/`)
   - ✅ Should NOT show Login page
6. Press browser **Forward** button
   - ✅ Should return to dashboard
   - ✅ Should NOT go through Login page

### Test Authenticated Users Cannot Access Login
1. While logged in (any role)
2. In browser address bar, type `http://localhost:3000/login`
3. Press Enter
   - ✅ Should immediately redirect to role-specific dashboard
   - ✅ Login page should not appear at all
4. Same behavior for `/register`
   - ✅ Should immediately redirect to role-specific dashboard

### Test Multiple Login Attempts
1. Logout
2. Go to `/login`
3. Login successfully
4. Press Back button
   - ✅ Should go to Home, NOT Login
5. Logout again
6. Go to `/login` again
7. Login successfully
8. Press Back button
   - ✅ Should go to Home, NOT Login (consistent behavior)

---

## Test 1: Candidate Role Protection

### Login & Navigation
1. Go to `http://localhost:3000/login`
2. Login with a candidate account
3. ✅ Should redirect to `/resume-analysis`
4. Navigate to `/profile` - ✅ Should work
5. Navigate to `/candidate-profile` - ✅ Should work
6. Navigate to `/resume-comparison` - ✅ Should work

### Cross-Role Protection
7. Try to access `/dashboard` (recruiter page)
   - ✅ Should redirect to `/resume-analysis`
8. Try to access `/admin` (admin page)
   - ✅ Should redirect to `/resume-analysis`

### Logout & Back Button Protection
9. Click logout button in navbar profile dropdown
10. ✅ Should redirect to `/` (home page)
11. Press browser **Back** button
    - ✅ Should NOT restore `/resume-analysis`
    - ✅ Should stay on `/` or navigate to public pages only
12. Press browser **Forward** button
    - ✅ Should NOT go to candidate pages

### Direct URL Access After Logout
13. In browser address bar, type `http://localhost:3000/resume-analysis`
    - ✅ Should redirect to `/`
14. Type `http://localhost:3000/profile`
    - ✅ Should redirect to `/`

---

## Test 2: Recruiter Role Protection

### Login & Navigation
1. Go to `http://localhost:3000/login`
2. Login with a recruiter account
3. ✅ Should redirect to `/dashboard`
4. Navigate to `/job-description` - ✅ Should work
5. Navigate to `/candidate-ranking` - ✅ Should work
6. Navigate to `/analytics` - ✅ Should work
7. Navigate to `/notifications` - ✅ Should work
8. Navigate to `/search` - ✅ Should work

### Cross-Role Protection
9. Try to access `/resume-analysis` (candidate page)
   - ✅ Should redirect to `/dashboard`
10. Try to access `/admin` (admin page)
    - ✅ Should redirect to `/dashboard`
11. Try to access `/upload-resume`
    - ✅ Should redirect to `/dashboard` (recruiters don't have this page)

### Logout & Back Button Protection
12. Click logout button in sidebar or profile dropdown
13. ✅ Should redirect to `/` (home page)
14. Press browser **Back** button
    - ✅ Should NOT restore `/dashboard`
    - ✅ Should stay on `/` or navigate to public pages only
15. Press browser **Forward** button
    - ✅ Should NOT go to recruiter pages

### Direct URL Access After Logout
16. In browser address bar, type `http://localhost:3000/dashboard`
    - ✅ Should redirect to `/`
17. Type `http://localhost:3000/job-description`
    - ✅ Should redirect to `/`

---

## Test 3: Admin Role Protection

### Login & Navigation
1. Go to `http://localhost:3000/login`
2. Login with an admin account
3. ✅ Should redirect to `/admin`
4. Navigate to `/settings` - ✅ Should work
5. Click logout button
6. ✅ Should redirect to `/`

### Cross-Role Protection
7. Login again as admin
8. Try to access `/resume-analysis` (candidate page)
   - ✅ Should redirect to `/admin`
9. Try to access `/dashboard` (recruiter page)
   - ✅ Should redirect to `/admin`

### Logout & Back Button Protection
10. Click logout button in admin dashboard or settings
11. ✅ Should redirect to `/` (home page)
12. Press browser **Back** button
    - ✅ Should NOT restore `/admin`
    - ✅ Should stay on `/` or navigate to public pages only
13. Press browser **Forward** button
    - ✅ Should NOT go to admin pages

### Direct URL Access After Logout
14. In browser address bar, type `http://localhost:3000/admin`
    - ✅ Should redirect to `/`
15. Type `http://localhost:3000/settings`
    - ✅ Should redirect to `/`

---

## Test 4: Registration Flow

### Test Each Role
1. Go to `http://localhost:3000/register`
2. Register as a **candidate**
   - ✅ Should redirect to `/resume-analysis` after registration
3. Logout and register as a **recruiter**
   - ✅ Should redirect to `/dashboard` after registration
4. Logout and register as an **admin**
   - ✅ Should redirect to `/admin` after registration

---

## Test 5: Public Pages (Not Logged In)

### Public Access
1. Logout or use incognito mode
2. Visit `/` - ✅ Should work
3. Visit `/login` - ✅ Should work
4. Visit `/register` - ✅ Should work
5. Visit `/contact` - ✅ Should work
6. Visit `/demo` - ✅ Should work

### Protected Page Prevention
7. Try to access `/resume-analysis`
   - ✅ Should redirect to `/`
8. Try to access `/dashboard`
   - ✅ Should redirect to `/`
9. Try to access `/admin`
   - ✅ Should redirect to `/`

---

## Test 6: Browser Scenarios

### Tab Close & Reopen
1. Login as any role
2. Navigate to their dashboard
3. Close the browser tab
4. Open a new tab and navigate to the protected page
   - ✅ Should remain logged in (localStorage persists)

### Manual Logout & Session Clear
1. Login as any role
2. Open browser DevTools (F12)
3. Go to Application/Storage → Local Storage
4. Delete `user` and `authToken`
5. Try to navigate to any protected page
   - ✅ Should redirect to `/`

### Refresh Page
1. Login as any role
2. Navigate to their dashboard
3. Press F5 (refresh)
   - ✅ Should remain on the same page (authenticated)

---

## Common Issues to Check

### Issue: Back button still shows protected pages
**Cause:** Browser aggressive caching
**Fix:** Check if `pageshow` event listener is properly attached in ProtectedRoute.js

### Issue: Redirect loop
**Cause:** Wrong role redirecting to wrong dashboard
**Fix:** Verify user.role matches one of: 'candidate', 'recruiter', 'admin' (case-sensitive)

### Issue: localStorage not clearing
**Cause:** Error in logout function
**Fix:** Check browser console for errors, ensure logout() in authService is being called

### Issue: Direct URL access works after logout
**Cause:** ProtectedRoute not checking authentication
**Fix:** Verify getUserFromStorage() is returning null when logged out

---

## Success Criteria

✅ All role-based routes are properly protected
✅ Logout redirects to home page for all roles
✅ Browser Back/Forward cannot restore protected pages after logout
✅ Direct URL access redirects appropriately
✅ Login/Register redirect to correct dashboard based on role
✅ Cross-role page access redirects to user's appropriate dashboard
✅ Public pages remain accessible without authentication
✅ No console errors during navigation or logout

---

## Browser Compatibility

This implementation has been tested and works on:
- ✅ Chrome/Edge (Chromium-based)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

The `pageshow` event is supported in all modern browsers.
