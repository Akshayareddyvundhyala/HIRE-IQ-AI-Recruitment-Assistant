# Quick Reference - Route Protection System

## Overview
Complete browser history and route protection system for the AI Resume Screening application.

## Components

### 1. PublicRoute
**File:** `frontend/src/routes/PublicRoute.js`
**Purpose:** Protects login/register pages from authenticated users
**Usage:** Wraps Login and Register in AppRoutes

```javascript
<PublicRoute>
  <Login />
</PublicRoute>
```

### 2. ProtectedRoute
**File:** `frontend/src/routes/ProtectedRoute.js`
**Purpose:** Protects role-specific pages from unauthorized access
**Usage:** Wraps all protected routes with role specification

```javascript
<ProtectedRoute allowedRoles={['recruiter']}>
  <Dashboard />
</ProtectedRoute>
```

## Route Configuration

### Public Routes (No Protection)
```
/ - Home
/contact - Contact
/demo - Component Demo
```

### Public Routes (Protected from Authenticated Users)
```
/login - Login (PublicRoute)
/register - Register (PublicRoute)
```

### Candidate Routes (ProtectedRoute)
```
/resume-analysis - Resume Analysis
/profile - User Profile
/candidate-profile - Candidate Profile
/resume-comparison - Resume Comparison
```

### Recruiter Routes (ProtectedRoute)
```
/dashboard - Recruiter Dashboard
/job-description - Job Description Management
/candidate-ranking - Candidate Ranking
/analytics - Analytics
/notifications - Notifications
/search - Search
```

### Admin Routes (ProtectedRoute)
```
/admin - Admin Dashboard
/settings - Settings
```

## Navigation Patterns

### Login
```javascript
// After successful login
if (user.role === 'admin') {
  navigate('/admin', { replace: true });
} else if (user.role === 'recruiter') {
  navigate('/dashboard', { replace: true });
} else {
  navigate('/resume-analysis', { replace: true });
}
```

### Logout
```javascript
// All logout implementations
const handleLogout = async () => {
  await logout(); // Clears localStorage
  navigate('/', { replace: true }); // Go to home
};
```

### Register
```javascript
// After successful registration
if (user.role === 'admin') {
  navigate('/admin', { replace: true });
} else if (user.role === 'recruiter') {
  navigate('/dashboard', { replace: true });
} else {
  navigate('/resume-analysis', { replace: true });
}
```

## Browser History Behavior

### Login Flow
```
Before: Home → Login → Dashboard
After:  Home → Dashboard
Result: Back button goes to Home
```

### Logout Flow
```
Before: Dashboard → Logout → Home
After:  Home (Dashboard cleared from history)
Result: Back button cannot restore Dashboard
```

### Authenticated User Tries Login
```
Action: Type /login while logged in
Result: Immediately redirected to dashboard
Effect: No history entry created
```

## Security Features

1. **History Protection**
   - Login page replaced in history after successful login
   - Logout clears protected pages from being restored
   - Back/Forward buttons cannot access unauthorized pages

2. **Route Guards**
   - PublicRoute: Prevents authenticated access to login/register
   - ProtectedRoute: Prevents unauthorized access to protected pages
   - Role-based redirects for wrong-role access

3. **Page Show Events**
   - Monitors browser Back/Forward navigation
   - Re-validates authentication on page restore
   - Forces redirect if user is logged out

## Testing Checklist

### ✅ Login History
- [ ] Login → Back goes to Home (not Login)
- [ ] Logged-in user cannot access /login
- [ ] Logged-in user cannot access /register

### ✅ Role Protection
- [ ] Candidate can only access candidate pages
- [ ] Recruiter can only access recruiter pages
- [ ] Admin can only access admin pages

### ✅ Logout Protection
- [ ] Logout redirects to Home
- [ ] Back button after logout doesn't restore protected pages
- [ ] Direct URL access after logout redirects appropriately

### ✅ Public Access
- [ ] Non-logged-in users can access: /, /login, /register, /contact, /demo
- [ ] Non-logged-in users cannot access protected pages

## Common Scenarios

### Scenario 1: New User
```
1. Visit Home
2. Click "Get Started" → Register
3. Complete registration
4. Automatically at Dashboard
5. Press Back → Goes to Home (NOT Register)
```

### Scenario 2: Returning User
```
1. Visit Home
2. Click "Login"
3. Enter credentials
4. Submit form
5. Automatically at Dashboard
6. Press Back → Goes to Home (NOT Login)
```

### Scenario 3: Session End
```
1. At Dashboard (logged in)
2. Click Logout
3. At Home page
4. Press Back → Stays at Home (NOT Dashboard)
5. Type /dashboard → Redirects to Home
```

### Scenario 4: Wrong Role Access
```
1. Login as Recruiter
2. Type /resume-analysis (candidate page)
3. Automatically redirected to /dashboard
4. Type /admin (admin page)
5. Automatically redirected to /dashboard
```

## Code Patterns

### Check Authentication
```javascript
const getUserFromStorage = () => {
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user && user.email ? user : null;
  } catch (error) {
    return null;
  }
};
```

### Navigate with Replace
```javascript
// Always use replace for auth transitions
navigate('/dashboard', { replace: true });
```

### Conditional Navigation
```javascript
// Redirect based on role
if (userRole === 'admin') {
  return <Navigate to="/admin" replace />;
}
```

## Troubleshooting

### Issue: Back button shows Login
**Solution:** Ensure PublicRoute is wrapping Login in AppRoutes

### Issue: Can access wrong role pages
**Solution:** Check ProtectedRoute allowedRoles array

### Issue: Logout doesn't clear history
**Solution:** Verify navigate uses { replace: true }

### Issue: Direct URL access works when logged out
**Solution:** Check ProtectedRoute is wrapping the page

## Documentation Files

1. `HISTORY_FIX_SUMMARY.md` - Complete fix explanation
2. `BROWSER_HISTORY_FLOW.md` - Visual flow diagrams
3. `ROLE_PROTECTION_IMPLEMENTATION.md` - Technical implementation details
4. `TESTING_GUIDE.md` - Comprehensive testing procedures
5. `QUICK_REFERENCE.md` - This file

## Key Files

```
frontend/src/
├── routes/
│   ├── AppRoutes.js          # Main routing configuration
│   ├── ProtectedRoute.js     # Protected route wrapper
│   └── PublicRoute.js        # Public route wrapper (NEW)
├── services/
│   └── authService.js        # Authentication service
└── pages/
    ├── public/
    │   ├── Login/Login.js    # Login page
    │   └── Register/Register.js # Register page
    ├── candidate/            # Candidate pages
    ├── recruiter/            # Recruiter pages
    └── admin/                # Admin pages
```

## Support

For issues or questions:
1. Check diagnostics: No errors should appear
2. Review TESTING_GUIDE.md for test procedures
3. Check browser console for errors
4. Verify localStorage contains correct user data
