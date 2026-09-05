# Component Architecture

## Navigation Structure

### 1. Marketing/Public Pages Navigation
**Component:** `src/components/Navbar/Navbar.js`
**Used on:** All public pages (Home, Contact, Login, Register, etc.)

**Features:**
- Logo: "AI Resume Screening"
- Links: Home, Features, About, Contact
- Actions: Login, Register buttons
- Fixed at top with padding compensation

**Purpose:** For visitors and unauthenticated users to navigate the marketing site

---

### 2. Dashboard Navigation (Logged-in Users)
**Component:** Built into `src/pages/Dashboard/Dashboard.js`
**Used on:** Dashboard page only

**Structure:**
- **Sidebar (Left):**
  - Logo
  - Dashboard
  - Upload Resume
  - Job Descriptions
  - Candidates
  - Analytics
  - Settings
  - Logout
  
- **Top Navigation Bar:**
  - Search box (candidates, jobs)
  - Notification bell (with badge)
  - Messages/Chat icon (with badge)
  - User profile dropdown (Recruiter)

**Purpose:** For authenticated users to navigate the application features

---

## Why They're Separate

### Marketing Nav (Public)
- Goal: Convert visitors to sign up
- Audience: Unauthenticated users
- Actions: Learn about product → Register/Login

### Dashboard Nav (Private)
- Goal: Use the application
- Audience: Authenticated users
- Actions: Perform recruitment tasks

---

## Current Implementation

```
App.js
├── ConditionalNavbar (shows Marketing Nav)
│   └── Hidden when path === '/dashboard'
│
└── Routes
    ├── Public Pages (with Marketing Nav)
    │   ├── Home
    │   ├── Contact
    │   ├── Login
    │   └── Register
    │
    └── Dashboard (with built-in Sidebar + Topnav)
        └── No Marketing Nav
```

---

## Recommendation

**Keep the current architecture** because:

1. ✅ Clear separation of concerns
2. ✅ Dashboard has its own complete navigation system (sidebar)
3. ✅ No confusion between marketing and app navigation
4. ✅ Users don't need "Login/Register" when already logged in
5. ✅ "Home/Features/About" don't apply to logged-in dashboard view

**The Dashboard topnav is correct as-is:**
- Search (find candidates/jobs)
- Notifications (recruitment updates)
- Messages (communication)
- Profile (user settings)

---

## If You Want Marketing Nav on Dashboard

**Only do this if:** You want users to be able to go back to the marketing site while logged in

**Implementation:** Add a "Home" or "Back to Site" link in the sidebar or topnav

**Not recommended because:** It breaks the application focus and creates navigation confusion
