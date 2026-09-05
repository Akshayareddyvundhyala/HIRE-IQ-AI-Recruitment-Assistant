# Database Documentation

## Overview
This project uses **PostgreSQL** as the primary database for storing application data.

## Database Schema

### Tables (To Be Implemented)

1. **users**
   - User authentication and profile information
   - Roles: admin, recruiter, candidate

2. **candidates**
   - Candidate profiles and information
   - Linked to users table

3. **jobs**
   - Job postings and descriptions
   - Created by recruiters

4. **resumes**
   - Uploaded resume files and metadata
   - ATS scores and analysis results

5. **applications**
   - Job applications from candidates
   - Links candidates to jobs

6. **interviews**
   - Interview scheduling and feedback
   - Links to applications

7. **skills**
   - Extracted skills from resumes
   - Many-to-many with resumes

8. **notifications**
   - User notifications and alerts

9. **analytics**
   - Aggregated data for dashboards

## Setup Instructions

### 1. Install PostgreSQL
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# macOS
brew install postgresql

# Windows
# Download and install from: https://www.postgresql.org/download/windows/
```

### 2. Create Database
```bash
# Access PostgreSQL
sudo -u postgres psql

# Create database and user
CREATE DATABASE resume_screening_db;
CREATE USER resume_user WITH ENCRYPTED PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE resume_screening_db TO resume_user;
\q
```

### 3. Update Environment Variables
Update `backend/.env` with your database credentials:
```
DATABASE_URL=postgresql://resume_user:your_password@localhost:5432/resume_screening_db
```

### 4. Run Migrations
```bash
cd backend
alembic upgrade head
```

## Database Management

### Create Migration
```bash
alembic revision --autogenerate -m "description"
```

### Apply Migrations
```bash
alembic upgrade head
```

### Rollback Migration
```bash
alembic downgrade -1
```

## Backup and Restore

### Backup
```bash
pg_dump -U resume_user resume_screening_db > backup.sql
```

### Restore
```bash
psql -U resume_user resume_screening_db < backup.sql
```

## Notes
- Database implementation is pending
- Schema design will be finalized during backend development
- Alembic will be used for database migrations
