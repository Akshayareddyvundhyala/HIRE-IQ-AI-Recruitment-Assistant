"""
Migration script to add 'explanation' column to applications table.
This enables AI explanation feature without breaking existing functionality.
Run from the backend directory: python migrations/add_explanation_column.py
"""

import sys
import os

# Add parent directory to path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import create_engine, text

# Get database URL from environment or use default
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:password@localhost:5432/resumee_db"
)

def upgrade():
    """Add explanation column to applications table"""
    engine = create_engine(DATABASE_URL)
    
    with engine.connect() as conn:
        # Check if column already exists
        result = conn.execute(text("""
            SELECT column_name 
            FROM information_schema.columns 
            WHERE table_name='applications' AND column_name='explanation'
        """))
        
        if result.fetchone() is None:
            # Add the column
            conn.execute(text("""
                ALTER TABLE applications 
                ADD COLUMN explanation JSON
            """))
            conn.commit()
            print("✓ Added 'explanation' column to applications table")
        else:
            print("✓ Column 'explanation' already exists")

def downgrade():
    """Remove explanation column from applications table"""
    engine = create_engine(DATABASE_URL)
    
    with engine.connect() as conn:
        conn.execute(text("""
            ALTER TABLE applications 
            DROP COLUMN IF EXISTS explanation
        """))
        conn.commit()
        print("✓ Removed 'explanation' column from applications table")

if __name__ == "__main__":
    print("Running migration: add_explanation_column")
    try:
        upgrade()
        print("Migration completed successfully!")
    except Exception as e:
        print(f"Migration failed: {e}")
        sys.exit(1)
