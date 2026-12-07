"""
Email Configuration Diagnostic Tool
Checks SMTP configuration and connectivity
"""

import os
from dotenv import load_dotenv
import smtplib

# Load environment variables
load_dotenv()

def diagnose_email_config():
    """Diagnose email configuration issues"""
    
    print("\n" + "="*70)
    print(" 🔍 EMAIL CONFIGURATION DIAGNOSTIC")
    print("="*70 + "\n")
    
    # Check 1: Environment variables loaded
    print("1️⃣  Checking environment variables...")
    print("-" * 70)
    
    smtp_server = os.getenv("SMTP_SERVER")
    smtp_port = os.getenv("SMTP_PORT")
    smtp_username = os.getenv("SMTP_USERNAME")
    smtp_password = os.getenv("SMTP_PASSWORD")
    from_email = os.getenv("FROM_EMAIL")
    from_name = os.getenv("FROM_NAME")
    
    issues = []
    
    print(f"SMTP_SERVER: {smtp_server if smtp_server else '❌ NOT SET'}")
    if not smtp_server:
        issues.append("SMTP_SERVER not configured")
    
    print(f"SMTP_PORT: {smtp_port if smtp_port else '❌ NOT SET'}")
    if not smtp_port:
        issues.append("SMTP_PORT not configured")
    
    print(f"SMTP_USERNAME: {smtp_username if smtp_username else '❌ NOT SET'}")
    if not smtp_username or smtp_username == "your-email@gmail.com":
        issues.append("SMTP_USERNAME not configured (still has placeholder)")
    
    print(f"SMTP_PASSWORD: {'✅ SET' if smtp_password and smtp_password != 'your-app-password' else '❌ NOT SET'}")
    if not smtp_password or smtp_password == "your-app-password":
        issues.append("SMTP_PASSWORD not configured (still has placeholder)")
    
    print(f"FROM_EMAIL: {from_email if from_email else '❌ NOT SET'}")
    print(f"FROM_NAME: {from_name if from_name else '❌ NOT SET'}")
    
    if issues:
        print("\n❌ Configuration Issues Found:")
        for issue in issues:
            print(f"   - {issue}")
        print("\n💡 Solution: Run 'python setup_email.py' to configure email settings")
        return False
    else:
        print("\n✅ All environment variables configured")
    
    # Check 2: SMTP connectivity
    print("\n2️⃣  Testing SMTP connectivity...")
    print("-" * 70)
    
    try:
        print(f"Connecting to {smtp_server}:{smtp_port}...")
        server = smtplib.SMTP(smtp_server, int(smtp_port), timeout=10)
        print("✅ Connected to SMTP server")
        
        print("Starting TLS...")
        server.starttls()
        print("✅ TLS started successfully")
        
        print(f"Authenticating as {smtp_username}...")
        server.login(smtp_username, smtp_password)
        print("✅ Authentication successful")
        
        server.quit()
        print("✅ Connection closed")
        
        print("\n" + "="*70)
        print(" ✅ EMAIL CONFIGURATION IS WORKING!")
        print("="*70)
        print("\nYou can now:")
        print("1. Run 'python test_email.py' to send a test OTP")
        print("2. Use the forgot password feature in your app")
        print()
        return True
        
    except smtplib.SMTPAuthenticationError as e:
        print(f"\n❌ Authentication Failed: {e}")
        print("\n💡 Possible causes:")
        print("   1. Wrong email or password")
        print("   2. App Password not generated (2FA required)")
        print("   3. 'Less secure app access' disabled (if not using App Password)")
        print("\n💡 Solution:")
        print("   1. Enable 2-Step Verification on your Google Account")
        print("   2. Generate App Password: https://myaccount.google.com/apppasswords")
        print("   3. Run 'python setup_email.py' with the correct credentials")
        return False
        
    except smtplib.SMTPException as e:
        print(f"\n❌ SMTP Error: {e}")
        print("\n💡 Check your SMTP server and port settings")
        return False
        
    except Exception as e:
        print(f"\n❌ Connection Error: {type(e).__name__}: {e}")
        print("\n💡 Possible causes:")
        print("   1. Network/firewall blocking SMTP")
        print("   2. Wrong SMTP server or port")
        print("   3. Timeout connecting to server")
        return False

if __name__ == "__main__":
    try:
        result = diagnose_email_config()
        exit(0 if result else 1)
    except KeyboardInterrupt:
        print("\n\n❌ Diagnostic cancelled by user")
        exit(1)
    except Exception as e:
        print(f"\n\n❌ Unexpected error: {e}")
        exit(1)
