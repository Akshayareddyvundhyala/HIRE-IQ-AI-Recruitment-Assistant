"""
Database Initialization
Create all tables and seed initial data
"""

from sqlalchemy.orm import Session
from app.database.base import Base
from app.database.connection import engine
import app.models

def init_db():
    """
    Initialize database
    Creates all tables defined in models
    """
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully!")

def seed_data(db: Session):
    """
    Seed initial data
    Add default users, roles, etc.
    """
    print("Seeding initial data...")
    # TODO: Add seed data logic
    print("Data seeded successfully!")

if __name__ == "__main__":
    init_db()
