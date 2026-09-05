"""
Verify database schema and explanation column
"""
import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy import create_engine, text, inspect

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:password@localhost:5432/resumee_db"
)

def verify_database():
    """Verify the database and explanation column"""
    print("=" * 80)
    print("DATABASE VERIFICATION")
    print("=" * 80)
    
    engine = create_engine(DATABASE_URL)
    
    try:
        with engine.connect() as conn:
            # Check database connection
            result = conn.execute(text("SELECT current_database()"))
            db_name = result.fetchone()[0]
            print(f"\n✓ Connected to database: {db_name}")
            
            # Check if applications table exists
            result = conn.execute(text("""
                SELECT EXISTS (
                    SELECT FROM information_schema.tables 
                    WHERE table_name = 'applications'
                )
            """))
            table_exists = result.fetchone()[0]
            
            if table_exists:
                print("✓ Applications table exists")
                
                # Get all columns
                result = conn.execute(text("""
                    SELECT column_name, data_type, is_nullable
                    FROM information_schema.columns
                    WHERE table_name = 'applications'
                    ORDER BY ordinal_position
                """))
                
                columns = result.fetchall()
                print(f"\n✓ Applications table has {len(columns)} columns:")
                
                has_explanation = False
                for col_name, data_type, is_nullable in columns:
                    if col_name == 'explanation':
                        has_explanation = True
                        print(f"  → {col_name} ({data_type}) - NULLABLE: {is_nullable} ✓✓✓")
                    else:
                        print(f"  - {col_name} ({data_type})")
                
                if has_explanation:
                    print("\n✅ SUCCESS: 'explanation' column is present!")
                else:
                    print("\n❌ ERROR: 'explanation' column is missing!")
                    return False
                
                # Count applications
                result = conn.execute(text("SELECT COUNT(*) FROM applications"))
                count = result.fetchone()[0]
                print(f"\n✓ Total applications in database: {count}")
                
                if count > 0:
                    # Check if any have explanations
                    result = conn.execute(text("""
                        SELECT COUNT(*) FROM applications 
                        WHERE explanation IS NOT NULL
                    """))
                    with_explanation = result.fetchone()[0]
                    print(f"✓ Applications with explanations: {with_explanation}")
                
            else:
                print("❌ Applications table does not exist!")
                return False
                
        print("\n" + "=" * 80)
        print("✅ DATABASE VERIFICATION COMPLETE")
        print("=" * 80)
        return True
        
    except Exception as e:
        print(f"\n❌ Database verification failed: {e}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    verify_database()
