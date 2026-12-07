"""
Test Email Service
This script tests the email sending functionality
"""

from app.services.email_service import send_otp_email
import sys

def test_email():
    """Test sending OTP email"""
    
    print("\n" + "="*60)
    print("TESTING EMAIL SERVICE")
    print("="*60 + "\n")
    
    # Test email address
    test_email_address = input("Enter your Gmail address to test: ").strip()
    
    if not test_email_address:
        print("❌ No email address provided")
        sys.exit(1)
    
    # Test data
    test_otp = "123456"
    test_name = "Test User"
    
    print(f"\n📧 Sending test OTP email to: {test_email_address}")
    print(f"🔢 OTP Code: {test_otp}")
    print(f"👤 User Name: {test_name}\n")
    
    # Attempt to send
    result = send_otp_email(test_email_address, test_otp, test_name)
    
    print("\n" + "="*60)
    if result:
        print("✅ EMAIL SENT SUCCESSFULLY!")
        print("="*60)
        print("\nPlease check your email inbox (and spam folder)")
        print(f"Look for an email from 'AI Resume Screening'")
        print(f"Subject: Password Reset OTP - AI Resume Screening")
    else:
        print("❌ EMAIL SENDING FAILED!")
        print("="*60)
        print("\nPossible issues:")
        print("1. SMTP credentials not set in .env file")
        print("2. Gmail App Password not generated")
        print("3. Wrong SMTP username/password")
        print("4. Network/firewall issues")
        print("\nCheck the logs above for detailed error messages")
    print("")

if __name__ == "__main__":
    test_email()
