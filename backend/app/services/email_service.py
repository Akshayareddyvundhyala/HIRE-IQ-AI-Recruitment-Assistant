"""
Email Service for sending OTP and notifications
Uses SMTP to send emails
"""

import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from typing import Optional
from dotenv import load_dotenv
import logging

# Load environment variables from .env file
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Email configuration
SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USERNAME = os.getenv("SMTP_USERNAME", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
FROM_EMAIL = os.getenv("FROM_EMAIL", "noreply@airesumescreen.com")
FROM_NAME = os.getenv("FROM_NAME", "AI Resume Screening")

# Log configuration (without exposing sensitive data)
logger.info(f"Email Service Configuration:")
logger.info(f"SMTP_SERVER: {SMTP_SERVER}")
logger.info(f"SMTP_PORT: {SMTP_PORT}")
logger.info(f"SMTP_USERNAME: {SMTP_USERNAME if SMTP_USERNAME else 'NOT SET'}")
logger.info(f"SMTP_PASSWORD: {'SET' if SMTP_PASSWORD else 'NOT SET'}")
logger.info(f"FROM_EMAIL: {FROM_EMAIL}")


def send_email(to_email: str, subject: str, html_content: str, text_content: Optional[str] = None) -> bool:
    """
    Send an email using SMTP
    
    Args:
        to_email: Recipient email address
        subject: Email subject
        html_content: HTML body of the email
        text_content: Plain text fallback (optional)
    
    Returns:
        bool: True if email sent successfully, False otherwise
    """
    
    # Validate SMTP credentials
    if not SMTP_USERNAME or not SMTP_PASSWORD:
        logger.error("❌ SMTP credentials not configured. Check SMTP_USERNAME and SMTP_PASSWORD in .env file")
        return False
    
    try:
        logger.info(f"📧 Attempting to send email to {to_email}")
        logger.info(f"Using SMTP server: {SMTP_SERVER}:{SMTP_PORT}")
        
        # Create message
        message = MIMEMultipart("alternative")
        message["Subject"] = subject
        message["From"] = f"{FROM_NAME} <{FROM_EMAIL}>"
        message["To"] = to_email
        
        # Add plain text version
        if text_content:
            part1 = MIMEText(text_content, "plain")
            message.attach(part1)
        
        # Add HTML version
        part2 = MIMEText(html_content, "html")
        message.attach(part2)
        
        # Connect and send
        logger.info(f"Connecting to SMTP server...")
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT, timeout=10) as server:
            server.set_debuglevel(1)  # Enable debug output
            logger.info(f"Starting TLS...")
            server.starttls()
            logger.info(f"Logging in as {SMTP_USERNAME}...")
            server.login(SMTP_USERNAME, SMTP_PASSWORD)
            logger.info(f"Sending message...")
            server.send_message(message)
        
        logger.info(f"✅ Email sent successfully to {to_email}")
        print(f"✓ Email sent successfully to {to_email}")
        return True
        
    except smtplib.SMTPAuthenticationError as e:
        logger.error(f"❌ SMTP Authentication failed: {e}")
        logger.error(f"Check SMTP_USERNAME and SMTP_PASSWORD in .env file")
        print(f"✗ SMTP Authentication failed: {e}")
        return False
    except smtplib.SMTPException as e:
        logger.error(f"❌ SMTP error occurred: {e}")
        print(f"✗ SMTP error: {e}")
        return False
    except Exception as e:
        logger.error(f"❌ Failed to send email to {to_email}: {type(e).__name__}: {e}")
        print(f"✗ Failed to send email to {to_email}: {e}")
        return False


def send_otp_email(to_email: str, otp: str, user_name: str) -> bool:
    """
    Send password reset OTP email
    
    Args:
        to_email: Recipient email
        otp: 6-digit OTP code
        user_name: User's name
    
    Returns:
        bool: True if sent successfully
    """
    
    subject = "Password Reset OTP - AI Resume Screening"
    
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {{
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
            }}
            .container {{
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f9f9f9;
            }}
            .header {{
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 30px;
                text-align: center;
                border-radius: 10px 10px 0 0;
            }}
            .content {{
                background: white;
                padding: 30px;
                border-radius: 0 0 10px 10px;
            }}
            .otp-box {{
                background: #f0f4ff;
                border: 2px dashed #667eea;
                padding: 20px;
                text-align: center;
                font-size: 32px;
                font-weight: bold;
                letter-spacing: 8px;
                margin: 20px 0;
                color: #667eea;
            }}
            .warning {{
                background: #fff3cd;
                border-left: 4px solid #ffc107;
                padding: 15px;
                margin: 20px 0;
            }}
            .footer {{
                text-align: center;
                color: #666;
                font-size: 12px;
                margin-top: 20px;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>Password Reset Request</h1>
            </div>
            <div class="content">
                <p>Hi {user_name},</p>
                <p>We received a request to reset your password for your AI Resume Screening account.</p>
                
                <p>Your One-Time Password (OTP) is:</p>
                <div class="otp-box">{otp}</div>
                
                <p>This OTP will expire in <strong>10 minutes</strong>.</p>
                
                <div class="warning">
                    <strong>⚠️ Security Notice:</strong>
                    <ul>
                        <li>Never share this OTP with anyone</li>
                        <li>We will never ask for your OTP via phone or email</li>
                        <li>If you didn't request this, please ignore this email</li>
                    </ul>
                </div>
                
                <p>To reset your password, enter this OTP on the password reset page.</p>
                
                <p>Best regards,<br>AI Resume Screening Team</p>
            </div>
            <div class="footer">
                <p>This is an automated email. Please do not reply.</p>
                <p>&copy; 2026 AI Resume Screening. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
    """
    
    text_content = f"""
    Password Reset Request
    
    Hi {user_name},
    
    We received a request to reset your password for your AI Resume Screening account.
    
    Your One-Time Password (OTP) is: {otp}
    
    This OTP will expire in 10 minutes.
    
    Security Notice:
    - Never share this OTP with anyone
    - We will never ask for your OTP via phone or email
    - If you didn't request this, please ignore this email
    
    To reset your password, enter this OTP on the password reset page.
    
    Best regards,
    AI Resume Screening Team
    """
    
    return send_email(to_email, subject, html_content, text_content)


def send_password_changed_email(to_email: str, user_name: str) -> bool:
    """
    Send confirmation email after password change
    
    Args:
        to_email: Recipient email
        user_name: User's name
    
    Returns:
        bool: True if sent successfully
    """
    
    subject = "Password Changed Successfully - AI Resume Screening"
    
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {{
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
            }}
            .container {{
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f9f9f9;
            }}
            .header {{
                background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                color: white;
                padding: 30px;
                text-align: center;
                border-radius: 10px 10px 0 0;
            }}
            .content {{
                background: white;
                padding: 30px;
                border-radius: 0 0 10px 10px;
            }}
            .success-icon {{
                font-size: 64px;
                text-align: center;
                margin: 20px 0;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>Password Changed</h1>
            </div>
            <div class="content">
                <div class="success-icon">✅</div>
                <p>Hi {user_name},</p>
                <p>Your password has been changed successfully.</p>
                <p>If you did not make this change, please contact our support team immediately.</p>
                <p>Best regards,<br>AI Resume Screening Team</p>
            </div>
        </div>
    </body>
    </html>
    """
    
    return send_email(to_email, subject, html_content)
