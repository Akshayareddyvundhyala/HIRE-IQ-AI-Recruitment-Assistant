# Database setup

The backend uses PostgreSQL through SQLAlchemy. The current models create four tables: `users`, `jobs`, `resumes`, and `applications`. Application records store match scores and an optional JSON explanation. Interview, skills, and notifications tables are not currently implemented.

## Configure

1. Install and start PostgreSQL.
2. Create the database:

   ```sql
   CREATE DATABASE resumee_db;
   ```

3. Copy `backend/.env.example` to `backend/.env` and set `DATABASE_URL` to match your local database, for example:

   ```env
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/resumee_db
   ```

4. From the `backend` directory, install the Python requirements and create the tables:

   ```powershell
   pip install -r requirements.txt
   python -m app.database.init_db
   ```

`init_db` creates missing tables from the SQLAlchemy models; it is not a schema migration tool. Back up the database before making manual schema changes.

## Current model relationships

- `users`: accounts, roles, profile information, password-reset fields, and OAuth identifiers.
- `jobs`: recruiter-owned job postings.
- `resumes`: uploaded resume metadata and file path, linked to a user.
- `applications`: candidate, resume, and job references; match score, ATS score, status, and explanation.

## Backups

Use PostgreSQL's standard `pg_dump` and `psql` tools to back up and restore your database. Keep backup files and credentials out of version control.
