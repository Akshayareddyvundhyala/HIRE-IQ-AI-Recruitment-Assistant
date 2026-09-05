# Mock API Services

This folder contains mock API services that simulate backend functionality with realistic delays and responses.

## Services

### 1. **authService.js**
Authentication and user management
- `login(email, password)` - Authenticate user
- `register(userData)` - Register new user
- `logout()` - Logout current user
- `getCurrentUser()` - Get logged-in user
- `isAuthenticated()` - Check auth status

**Demo Credentials:**
- Email: `recruiter@example.com`, Password: `password123`
- Email: `admin@example.com`, Password: `admin123`

### 2. **resumeService.js**
Resume upload and management
- `uploadResume(file, jobRole)` - Upload and analyze resume (2s delay)
- `getResumes(filters)` - Get all resumes with optional filters
- `getResumeById(id)` - Get specific resume
- `updateResumeStatus(id, status)` - Update resume status
- `deleteResume(id)` - Delete resume

**Filters:** `status`, `jobRole`, `minScore`

### 3. **candidateService.js**
Candidate management
- `getCandidates(filters)` - Get all candidates
- `getCandidateById(id)` - Get detailed candidate info
- `getTopCandidates(limit)` - Get top performers
- `updateCandidateStatus(id, status)` - Update status
- `shortlistCandidate(id)` - Shortlist candidate
- `rejectCandidate(id)` - Reject candidate
- `scheduleInterview(candidateId, data)` - Schedule interview

**Filters:** `status`, `jobRole`, `minScore`, `search`

### 4. **jobService.js**
Job description management
- `getJobs(filters)` - Get all jobs
- `getJobById(id)` - Get specific job
- `createJob(jobData)` - Create new job
- `updateJob(id, jobData)` - Update job
- `deleteJob(id)` - Delete job
- `updateJobStatus(id, status)` - Update job status
- `getJobApplicants(jobId)` - Get job applicants

**Filters:** `status`, `type`, `location`, `search`

### 5. **notificationService.js**
Notification management
- `getNotifications(filters)` - Get all notifications
- `getUnreadCount()` - Get unread count
- `markAsRead(id)` - Mark single as read
- `markAllAsRead()` - Mark all as read
- `deleteNotification(id)` - Delete notification
- `createNotification(data)` - Create new notification

**Filters:** `type`, `read`

### 6. **analyticsService.js**
Analytics and reporting
- `getAnalyticsOverview()` - Get dashboard overview (1.2s delay)
- `getApplicationsByMonth(months)` - Monthly application data
- `getTopSkills(limit)` - Most common skills
- `getApplicationsBySource()` - Application sources
- `getHiringFunnel()` - Hiring pipeline stats
- `getAnalyticsByDateRange(start, end)` - Date range analytics
- `exportAnalyticsReport(format)` - Export report (2s delay)

## Usage Example

```javascript
import { 
  login, 
  getCandidates, 
  uploadResume, 
  getNotifications 
} from '../services';

// Login
const handleLogin = async () => {
  try {
    const response = await login('recruiter@example.com', 'password123');
    console.log(response.data.user);
  } catch (error) {
    console.error(error.message);
  }
};

// Get candidates with loading state
const [loading, setLoading] = useState(false);
const [candidates, setCandidates] = useState([]);

const fetchCandidates = async () => {
  setLoading(true);
  try {
    const response = await getCandidates({ status: 'Shortlisted' });
    setCandidates(response.data);
  } catch (error) {
    console.error(error.message);
  } finally {
    setLoading(false);
  }
};

// Upload resume with progress
const handleUpload = async (file) => {
  setLoading(true);
  try {
    const response = await uploadResume(file, 'Frontend Developer');
    console.log('ATS Score:', response.data.atsScore);
  } catch (error) {
    alert(error.message);
  } finally {
    setLoading(false);
  }
};
```

## Features

✅ Realistic API delays (300ms - 2s)
✅ Promise-based async/await support
✅ Error handling and validation
✅ Filtering and search capabilities
✅ localStorage for auth persistence
✅ Loading states compatible
✅ Comprehensive mock data

## API Response Format

All services return a consistent response format:

```javascript
// Success
{
  success: true,
  data: { /* result data */ },
  message: 'Operation successful' // optional
}

// Error
{
  success: false,
  message: 'Error description'
}
```

## Notes

- All delays are configured at the top of each service file
- Data is stored in `/src/data/` folder
- Auth uses localStorage (client-side only)
- No real backend required
- Perfect for prototyping and testing
