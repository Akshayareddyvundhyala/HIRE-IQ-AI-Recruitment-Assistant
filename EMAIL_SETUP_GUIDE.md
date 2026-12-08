# Email setup

Email is used by the backend password-reset flow. The email service reads SMTP configuration from `backend/.env`.

## Configure SMTP

Copy `backend/.env.example` to `backend/.env` and set:

```env
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-account@example.com
SMTP_PASSWORD=your-provider-app-password
FROM_EMAIL=your-account@example.com
FROM_NAME=HIRE-IQ AI Recruitment Assistant
```

Use the SMTP credentials required by your provider. For Gmail, use an App Password if Google requires it for the account. Do not commit the `.env` file or paste credentials into source code.

Restart the backend after changing environment values. Request a reset from `POST /api/auth/forgot-password`; the OTP expires after 10 minutes. Provider delivery depends on valid SMTP configuration and network access to the configured server.

## Troubleshooting

- Confirm `SMTP_SERVER`, `SMTP_PORT`, `SMTP_USERNAME`, and `SMTP_PASSWORD` are set.
- Confirm the provider allows SMTP access and the account credentials are valid.
- Check backend logs for SMTP errors, without sharing passwords or OTPs.
- Use `http://127.0.0.1:8000/docs` to inspect the available authentication endpoints.

The repository does not include dedicated email setup, diagnosis, or test scripts. Test email delivery through the password-reset flow in a development environment.
