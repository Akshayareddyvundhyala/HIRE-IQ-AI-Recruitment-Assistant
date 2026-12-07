# 📧 Email OTP Setup Guide

## Current Status
✅ Email service code is working  
✅ Database migration completed  
✅ API endpoints ready  
❌ SMTP credentials need configuration  

---

## Quick Setup (3 Steps)

### Step 1: Generate Gmail App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Click **Security** → Enable **2-Step Verification** (if not already enabled)
3. Go to **App Passwords**: https://myaccount.google.com/apppasswords
4. Select **Mail** and your device
5. Click **Generate**
6. Copy the **16-character password** (remove spaces)

**Example App Password:** `abcd efgh ijkl mnop` → Use as: `abcdefghijklmnop`

---

### Step 2: Configure Email Credentials

**Option A: Interactive Setup (Recommended)**
```bash
cd backend
python setup_email.py
```
This will guide you through the setup process.

**Option B: Manual Setup**

Edit `backend/.env` file:
```env
SMTP_USERNAME=your-real-email@gmail.com
SMTP_PASSWORD=abcdefghijklmnop
```

Replace:
- `your-real-email@gmail.com` with your actual Gmail address
- `abcdefghijklmnop` with your 16-character App Password (no spaces)

---

### Step 3: Test Email Delivery

```bash
cd backend
python diagnose_email.py
```

This will:
- ✅ Check if credentials are loaded
- ✅ Test SMTP connection
- ✅ Verify authentication

If successful, send a test OTP:
```bash
python test_email.py
```

---

## Diagnostic Tools

### 1. Check Configuration
```bash
python diagnose_email.py
```

**What it checks:**
- Environment variables loaded correctly
- SMTP credentials configured
- SMTP server connectivity
- Authentication working

### 2. Send Test Email
```bash
python test_email.py
```

**What it does:**
- Prompts for recipient email
- Sends a test OTP email
- Shows detailed logs
- Confirms delivery

### 3. Interactive Setup
```bash
python setup_email.py
```

**What it does:**
- Guides you through Gmail setup
- Updates .env file automatically
- Validates credentials
- Offers to send test email

---

## Troubleshooting

### Issue: "Authentication Failed"

**Symptoms:**
```
❌ SMTP Authentication failed
```

**Solutions:**
1. **Enable 2-Step Verification**
   - Go to https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Generate App Password**
   - Go to https://myaccount.google.com/apppasswords
   - Create a new App Password
   - Use the 16-character password (not your regular Gmail password)

3. **Check .env file**
   - Make sure you're using the App Password, not your regular password
   - Remove any spaces from the password
   - Restart the backend server after updating .env

### Issue: "Connection Timeout"

**Symptoms:**
```
❌ Connection Error: timeout
```

**Solutions:**
1. Check your internet connection
2. Check if firewall is blocking port 587
3. Try using port 465 with SSL (update SMTP_PORT in .env)

### Issue: "Environment Variables Not Loaded"

**Symptoms:**
```
❌ SMTP_USERNAME not configured (still has placeholder)
```

**Solutions:**
1. Make sure you edited `backend/.env` (not the example file)
2. Remove quotes if you added them: `SMTP_USERNAME=email@gmail.com` not `SMTP_USERNAME="email@gmail.com"`
3. Restart the backend server after updating .env

### Issue: "Email Not Received"

**Solutions:**
1. Check spam/junk folder
2. Wait 1-2 minutes for delivery
3. Verify recipient email is correct
4. Check backend logs for errors
5. Run `python test_email.py` to test directly

---

## Alternative Email Providers

If Gmail doesn't work, you can use other providers:

### SendGrid (Recommended for Production)

1. Sign up at https://sendgrid.com/
2. Get API key
3. Update `.env`:
```env
SMTP_SERVER=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USERNAME=apikey
SMTP_PASSWORD=your-sendgrid-api-key
```

### AWS SES

1. Set up AWS SES
2. Verify your domain/email
3. Get SMTP credentials
4. Update `.env`:
```env
SMTP_SERVER=email-smtp.us-east-1.amazonaws.com
SMTP_PORT=587
SMTP_USERNAME=your-aws-ses-username
SMTP_PASSWORD=your-aws-ses-password
```

### Outlook/Hotmail

```env
SMTP_SERVER=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USERNAME=your-email@outlook.com
SMTP_PASSWORD=your-password
```

---

## Backend Server Restart

After updating `.env`, restart the backend:

### If using terminal:
Press `Ctrl+C` to stop, then:
```bash
cd backend
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### If using background process:
The server will auto-reload changes to Python files, but **not** to `.env`.  
You must restart manually for .env changes.

---

## Verification Checklist

- [ ] 2-Step Verification enabled on Gmail
- [ ] App Password generated
- [ ] `.env` file updated with real credentials
- [ ] Backend server restarted
- [ ] `python diagnose_email.py` passes all checks
- [ ] `python test_email.py` sends email successfully
- [ ] Test email received (check inbox and spam)

---

## Testing the Full Flow

### 1. Test via API (Recommended)

```bash
# Request OTP
curl -X POST "http://127.0.0.1:8000/api/auth/forgot-password?email=test@example.com"

# Check your email for OTP

# Verify OTP
curl -X POST "http://127.0.0.1:8000/api/auth/verify-otp?email=test@example.com&otp=123456"

# Reset password
curl -X POST "http://127.0.0.1:8000/api/auth/reset-password" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","otp":"123456","new_password":"newpass123"}'
```

### 2. Test via Frontend

1. Go to http://localhost:5173/login
2. Click "Forgot Password?"
3. Enter your email
4. Check email for OTP
5. Enter OTP
6. Set new password

---

## API Documentation

View all email-related endpoints:
http://127.0.0.1:8000/docs#/Authentication

Endpoints:
- `POST /api/auth/forgot-password` - Request OTP
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/reset-password` - Reset password

---

## Security Notes

### .env File Security
- ✅ `.env` is in `.gitignore` (never commit credentials)
- ✅ Use different credentials for dev/production
- ✅ Rotate passwords regularly
- ✅ Use environment-specific .env files

### Email Security
- ✅ OTP expires in 10 minutes
- ✅ One-time use only
- ✅ Cleared after password reset
- ✅ No email disclosure in error messages

### Production Recommendations
- Use professional email service (SendGrid/AWS SES)
- Enable rate limiting on OTP requests
- Add CAPTCHA on forgot password page
- Monitor failed attempts
- Enable email logging

---

## Support

If you're still having issues:

1. **Check diagnostic output:**
   ```bash
   python diagnose_email.py
   ```

2. **Check backend logs:**
   - Look for detailed error messages
   - SMTP debug output enabled

3. **Verify credentials:**
   - Double-check App Password (16 chars, no spaces)
   - Make sure 2FA is enabled
   - Try logging into Gmail to verify account is active

4. **Test basic connectivity:**
   ```bash
   telnet smtp.gmail.com 587
   ```

---

## Quick Reference

### Files Created
- `backend/app/services/email_service.py` - Email sending service
- `backend/setup_email.py` - Interactive setup helper
- `backend/diagnose_email.py` - Configuration diagnostic
- `backend/test_email.py` - Test email sending

### Configuration
- `backend/.env` - SMTP credentials
- `SMTP_SERVER` - smtp.gmail.com
- `SMTP_PORT` - 587
- `SMTP_USERNAME` - Your Gmail address
- `SMTP_PASSWORD` - 16-character App Password

### Commands
```bash
# Setup
python setup_email.py

# Diagnose
python diagnose_email.py

# Test
python test_email.py
```

---

**Need Help?** Run `python diagnose_email.py` for detailed diagnostic information.
