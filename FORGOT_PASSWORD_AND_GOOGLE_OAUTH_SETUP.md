# 🔐 Forgot Password & Google OAuth Setup Guide

This guide explains how to configure and use the new authentication features.

---

## ✅ What's Been Implemented

### 1. Forgot Password with OTP Email
- Users can request a password reset via email
- 6-digit OTP code sent to registered email
- OTP expires in 10 minutes
- Secure password reset flow

### 2. Google OAuth Login
- Login with Google account
- No password required for Google users
- Automatic account creation for new users
- Seamless integration with existing accounts

---

## 🗄️ Database Changes

### Migration Applied
The following columns were added to the `users` table:

```sql
-- OTP Fields
reset_otp VARCHAR(6)
reset_otp_expiry TIMESTAMP

-- OAuth Fields
google_id VARCHAR(255) UNIQUE
oauth_provider VARCHAR(50)

-- Password is now NULLABLE (for OAuth users)
password VARCHAR(255) NULL
```

**Migration Status:** ✅ Completed

---

## 📧 Email Configuration (SMTP)

### Step 1: Configure Gmail for SMTP

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password:**
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and your device
   - Copy the 16-character password

### Step 2: Update .env File

Edit `backend/.env` and add your email credentials:

```env
# Email (SMTP) - for OTP
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-16-char-app-password
FROM_EMAIL=noreply@airesumescreen.com
FROM_NAME=AI Resume Screening
```

### Alternative SMTP Providers

**SendGrid:**
```env
SMTP_SERVER=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USERNAME=apikey
SMTP_PASSWORD=your-sendgrid-api-key
```

**AWS SES:**
```env
SMTP_SERVER=email-smtp.us-east-1.amazonaws.com
SMTP_PORT=587
SMTP_USERNAME=your-aws-ses-username
SMTP_PASSWORD=your-aws-ses-password
```

---

## 🔑 Google OAuth Configuration

### Step 1: Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable "Google+ API"
4. Go to **Credentials** → **Create Credentials** → **OAuth client ID**
5. Choose **Web application**
6. Add Authorized JavaScript origins:
   ```
   http://localhost:5173
   http://127.0.0.1:5173
   ```
7. Add Authorized redirect URIs:
   ```
   http://localhost:5173/auth/google/callback
   http://127.0.0.1:5173/auth/google/callback
   ```
8. Copy the **Client ID** and **Client Secret**

### Step 2: Update Configuration Files

**Backend** (`backend/.env`):
```env
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
```

**Frontend** (`frontend/src/pages/public/Login/Login.js`):
```javascript
// Line ~106
const GOOGLE_CLIENT_ID = 'your-client-id.apps.googleusercontent.com';
```

**Backend Auth Router** (`backend/app/routers/auth.py`):
```python
# Line ~305
GOOGLE_CLIENT_ID = "your-client-id.apps.googleusercontent.com"
```

Or better yet, use environment variable:
```python
import os
GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")
```

---

## 🚀 Testing the Features

### Test Forgot Password Flow

1. **Request OTP:**
   ```bash
   curl -X POST "http://127.0.0.1:8000/api/auth/forgot-password?email=test@example.com"
   ```

2. **Check your email** for the 6-digit OTP

3. **Verify OTP:**
   ```bash
   curl -X POST "http://127.0.0.1:8000/api/auth/verify-otp?email=test@example.com&otp=123456"
   ```

4. **Reset Password:**
   ```bash
   curl -X POST "http://127.0.0.1:8000/api/auth/reset-password" \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","otp":"123456","new_password":"newpassword123"}'
   ```

### Test Google OAuth

1. Open http://localhost:5173/login
2. Click "Login with Google"
3. Select your Google account
4. You'll be redirected back and logged in automatically

---

## 📍 API Endpoints

### Forgot Password

**POST** `/api/auth/forgot-password`
- Query param: `email`
- Sends OTP to email
- Response: `{ success: true, message: "OTP sent..." }`

**POST** `/api/auth/verify-otp`
- Query params: `email`, `otp`
- Verifies OTP validity
- Response: `{ success: true, message: "OTP verified" }`

**POST** `/api/auth/reset-password`
- Body: `{ email, otp, new_password }`
- Resets password using verified OTP
- Response: `{ success: true, message: "Password reset successfully" }`

### Google OAuth

**POST** `/api/auth/google`
- Body: `{ google_token }`
- Authenticates/creates user via Google
- Response: `{ access_token, token_type, user }`

---

## 🎨 Frontend Pages

### Forgot Password Page
- **URL:** http://localhost:5173/forgot-password
- **Features:**
  - Step 1: Enter email
  - Step 2: Enter OTP
  - Step 3: Set new password
  - Visual step indicator
  - Back to login link

### Login Page Updates
- **Forgot Password link:** Now routes to `/forgot-password`
- **Google OAuth button:** Fully functional
- **URL:** http://localhost:5173/login

---

## 🔒 Security Features

### OTP Security
- ✅ 6-digit random code
- ✅ 10-minute expiration
- ✅ One-time use only
- ✅ Cleared after successful password reset
- ✅ No email disclosure (security best practice)

### Google OAuth Security
- ✅ Token verification via Google API
- ✅ Secure token storage
- ✅ Auto account linking by email
- ✅ No password storage for OAuth users

---

## 📦 Required Packages

### Backend
```bash
pip install google-auth google-auth-oauthlib google-auth-httplib2
```

**Already Installed:** ✅

### Frontend
```bash
npm install
# No additional packages required
```

---

## 🐛 Troubleshooting

### Email Not Sending

1. **Check SMTP credentials** in `.env`
2. **Verify Gmail App Password** is correct (not regular password)
3. **Check firewall** allows port 587
4. **Check backend logs** for email errors

### Google OAuth Not Working

1. **Verify Client ID** matches in all places
2. **Check redirect URI** is exactly configured in Google Console
3. **Enable Google+ API** in Google Cloud Console
4. **Check CORS** settings allow your frontend domain

### OTP Expired

- OTPs expire after 10 minutes
- Request a new OTP using the "Resend OTP" button

---

## 📝 Next Steps

### For Production:

1. **Use Environment Variables:**
   ```python
   # backend/app/routers/auth.py
   import os
   GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")
   ```

2. **Use Professional Email Service:**
   - SendGrid (recommended)
   - AWS SES
   - Mailgun
   - Postmark

3. **Add Rate Limiting:**
   - Limit OTP requests per email
   - Prevent brute force attacks

4. **Add Email Templates:**
   - Customize OTP email design
   - Add company branding

5. **Add Logging:**
   - Log OTP requests
   - Monitor OAuth attempts
   - Track failed attempts

---

## ✅ Testing Checklist

- [ ] SMTP credentials configured in `.env`
- [ ] Google OAuth Client ID configured
- [ ] Database migration applied
- [ ] Backend server restarted
- [ ] Frontend server running
- [ ] Can request OTP
- [ ] OTP email received
- [ ] Can verify OTP
- [ ] Can reset password
- [ ] Google login button visible
- [ ] Google OAuth flow works
- [ ] New Google users created
- [ ] Existing users can link Google account

---

## 🎉 Features Live!

Your application now has:
- ✅ Secure password reset via email OTP
- ✅ Google OAuth login integration
- ✅ Seamless user experience
- ✅ Professional authentication flow

**Frontend URL:** http://localhost:5173/login  
**Backend API Docs:** http://127.0.0.1:8000/docs

Happy authenticating! 🚀
