# Password reset and Google OAuth

The backend exposes password-reset OTP and Google authorization-code endpoints under `/api/auth`. Provider credentials are optional for running unrelated API features.

## Password reset by email

Configure SMTP as described in [Email setup](EMAIL_SETUP_GUIDE.md). The flow is:

1. `POST /api/auth/forgot-password?email=...` requests a reset code.
2. `POST /api/auth/verify-otp?email=...&otp=...` verifies the code.
3. `POST /api/auth/reset-password?email=...&otp=...&new_password=...` changes the password.

The OTP is six digits and expires after 10 minutes. OAuth-only accounts cannot reset a password through this flow. The API currently accepts these fields as query parameters; use HTTPS and avoid logging request URLs containing OTPs or new passwords in any deployed environment.

## Google OAuth configuration

Set the following in `backend/.env`:

```env
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
```

Configure the Google OAuth client with the frontend origin and redirect URI actually used by the client. The callback URL and redirect URI must match exactly between the frontend and Google Cloud Console. Then post the authorization `code` and `redirect_uri` to `POST /api/auth/google`.

Keep the client secret on the backend only. Do not hard-code secrets in frontend source or commit `.env` files.

## Further reading

- [API reference](docs/API-documentation/README.md)
- [Email setup](EMAIL_SETUP_GUIDE.md)
- FastAPI interactive documentation: `http://127.0.0.1:8000/docs`
