"""
Email Setup Helper
This script helps you configure email settings for OTP delivery
"""

import os
from pathlib import Path

def setup_email():
    """Interactive email setup"""
    
    print("\n" + "="*70)
    print(" 📧 EMAIL SETUP FOR OTP DELIVERY")
    print("="*70 + "\n")
    
    print("This script will help you configure Gmail for sending OTP emails.\n")
    
    # Step 1: Gmail Setup Instructions
    print("📋 STEP 1: Set up Gmail App Password")
    print("-" * 70)
    print("1. Go to your Google Account: https://myaccount.google.com/")
    print("2. Security → 2-Step Verification (Enable if not already)")
    print("3. App Passwords: https://myaccount.google.com/apppasswords")
    print("4. Select 'Mail' and your device")
    print("5. Copy the 16-character password (without spaces)")
    print("-" * 70 + "\n")
    
    input("Press Enter when you have your App Password ready...")
    
    # Step 2: Get credentials
    print("\n📝 STEP 2: Enter your Gmail credentials")
    print("-" * 70)
    
    gmail_address = input("Enter your Gmail address: ").strip()
    app_password = input("Enter your 16-character App Password: ").strip().replace(" ", "")
    
    if not gmail_address or not app_password:
        print("\n❌ Error: Both email and password are required")
        return
    
    if "@gmail.com" not in gmail_address.lower():
        print("\n⚠️  Warning: This doesn't look like a Gmail address")
        proceed = input("Continue anyway? (y/n): ").strip().lower()
        if proceed != 'y':
            return
    
    # Step 3: Update .env file
    print("\n📝 STEP 3: Updating .env file")
    print("-" * 70)
    
    env_path = Path(__file__).parent / '.env'
    
    if not env_path.exists():
        print(f"❌ Error: .env file not found at {env_path}")
        return
    
    # Read current .env
    with open(env_path, 'r') as f:
        lines = f.readlines()
    
    # Update SMTP settings
    updated_lines = []
    smtp_username_updated = False
    smtp_password_updated = False
    
    for line in lines:
        if line.startswith('SMTP_USERNAME='):
            updated_lines.append(f'SMTP_USERNAME={gmail_address}\n')
            smtp_username_updated = True
        elif line.startswith('SMTP_PASSWORD='):
            updated_lines.append(f'SMTP_PASSWORD={app_password}\n')
            smtp_password_updated = True
        else:
            updated_lines.append(line)
    
    # Write back to .env
    with open(env_path, 'w') as f:
        f.writelines(updated_lines)
    
    print(f"✅ .env file updated successfully")
    print(f"   SMTP_USERNAME: {gmail_address}")
    print(f"   SMTP_PASSWORD: {'*' * len(app_password)}")
    
    # Step 4: Test email
    print("\n📧 STEP 4: Test email sending")
    print("-" * 70)
    test = input("Do you want to send a test email? (y/n): ").strip().lower()
    
    if test == 'y':
        test_email_address = input("Enter email address to receive test: ").strip()
        if test_email_address:
            print("\n🔄 Sending test email...")
            print("   (You need to restart the backend server for .env changes to take effect)")
            print("   Run: python test_email.py")
    
    print("\n" + "="*70)
    print(" ✅ EMAIL SETUP COMPLETE")
    print("="*70)
    print("\n📌 Next Steps:")
    print("1. Restart your backend server (if running)")
    print("2. Run: python test_email.py")
    print("3. Check your email for the test OTP")
    print("\n")

if __name__ == "__main__":
    try:
        setup_email()
    except KeyboardInterrupt:
        print("\n\n❌ Setup cancelled by user")
    except Exception as e:
        print(f"\n\n❌ Error: {e}")
