"""
Migration: Add password reset OTP and Google OAuth fields
Run this to add:
- reset_otp (6-digit code)
- reset_otp_expiry (timestamp)
- google_id (for Google OAuth)
- oauth_provider (google, etc.)
"""

import psycopg2
from datetime import datetime

# Database connection
DB_CONFIG = {
    'host': 'localhost',
    'port': 5432,
    'database': 'resumee_db',
    'user': 'postgres',
    'password': 'password'
}

def run_migration():
    """Add OTP and OAuth columns to users table"""
    
    conn = psycopg2.connect(**DB_CONFIG)
    cursor = conn.cursor()
    
    try:
        print("Starting migration...")
        
        # Add reset_otp column (6-digit code)
        cursor.execute("""
            ALTER TABLE users 
            ADD COLUMN IF NOT EXISTS reset_otp VARCHAR(6);
        """)
        print("✓ Added reset_otp column")
        
        # Add reset_otp_expiry column
        cursor.execute("""
            ALTER TABLE users 
            ADD COLUMN IF NOT EXISTS reset_otp_expiry TIMESTAMP;
        """)
        print("✓ Added reset_otp_expiry column")
        
        # Add google_id column
        cursor.execute("""
            ALTER TABLE users 
            ADD COLUMN IF NOT EXISTS google_id VARCHAR(255) UNIQUE;
        """)
        print("✓ Added google_id column")
        
        # Add oauth_provider column
        cursor.execute("""
            ALTER TABLE users 
            ADD COLUMN IF NOT EXISTS oauth_provider VARCHAR(50);
        """)
        print("✓ Added oauth_provider column")
        
        # Make password nullable (for OAuth users who don't have passwords)
        cursor.execute("""
            ALTER TABLE users 
            ALTER COLUMN password DROP NOT NULL;
        """)
        print("✓ Made password nullable for OAuth users")
        
        conn.commit()
        print("\n✅ Migration completed successfully!")
        
    except Exception as e:
        conn.rollback()
        print(f"\n❌ Migration failed: {e}")
        raise
    finally:
        cursor.close()
        conn.close()

if __name__ == "__main__":
    run_migration()
