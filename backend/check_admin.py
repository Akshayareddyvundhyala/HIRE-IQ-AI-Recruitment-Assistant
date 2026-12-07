"""
Script to check if admin user exists in the database.
Run this from the backend directory: python check_admin.py
"""

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.models.user import User

# Database connection
DATABASE_URL = "postgresql://postgres:reddy123@localhost:5432/resumee_db"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def check_admin_user():
    db = SessionLocal()
    try:
        # Check if admin exists
        admin_user = db.query(User).filter(User.email == "admin@airesumescreening.com").first()
        
        if admin_user:
            print("✅ Admin user found in database!")
            print(f"   ID: {admin_user.id}")
            print(f"   Name: {admin_user.name}")
            print(f"   Email: {admin_user.email}")
            print(f"   Role: {admin_user.role}")
            print(f"   Has Password: {'Yes' if admin_user.password else 'No'}")
        else:
            print("❌ Admin user NOT found in database!")
            print("\nPlease run: python create_admin.py")
        
        # Also show all users with admin role
        print("\n" + "="*50)
        print("All users with 'admin' role:")
        print("="*50)
        all_admins = db.query(User).filter(User.role == "admin").all()
        if all_admins:
            for admin in all_admins:
                print(f"  - {admin.email} (ID: {admin.id}, Name: {admin.name})")
        else:
            print("  No admin users found")
            
    except Exception as e:
        print(f"❌ Error checking admin user: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    check_admin_user()
