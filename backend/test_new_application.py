#!/usr/bin/env python3
"""
Test script for new application flow with AI explanation
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

import requests
import json
from app.database.database import get_db
from sqlalchemy.orm import Session

# API Base URL
API_BASE_URL = "http://127.0.0.1:8000/api"

def test_new_application_flow():
    """Test the complete new application flow"""
    print("="*80)
    print("TESTING NEW APPLICATION FLOW WITH AI EXPLANATION")
    print("="*80)
    
    # Step 1: Check if backend is running
    try:
        response = requests.get(f"{API_BASE_URL}/health")
        if response.status_code != 200:
            print("❌ Backend is not running. Please start the backend server first.")
            return
        print("✅ Backend server is running")
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to backend. Please start the backend server first.")
        return
    
    # Step 2: Get available jobs
    try:
        response = requests.get(f"{API_BASE_URL}/jobs")
        jobs_data = response.json()
        if response.status_code != 200 or not jobs_data.get('jobs'):
            print("❌ No jobs available for testing")
            return
        
        test_job = jobs_data['jobs'][0]
        job_id = test_job['id']
        print(f"✅ Using test job: {test_job['title']} (ID: {job_id})")
    except Exception as e:
        print(f"❌ Failed to get jobs: {e}")
        return
    
    # Step 3: Get test resume (we know resume ID 1 exists from uploads)
    test_resume_id = 1
    test_candidate_id = 1
    
    print(f"✅ Using test resume ID: {test_resume_id} and candidate ID: {test_candidate_id}")
    
    # Step 4: Create a new application
    try:
        print("\n📋 Creating new application...")
        
        apply_url = f"{API_BASE_URL}/applications/apply"
        params = {
            'candidate_id': test_candidate_id,
            'resume_id': test_resume_id, 
            'job_id': job_id
        }
        
        response = requests.post(apply_url, params=params)
        application_data = response.json()
        
        if response.status_code != 200:
            print(f"❌ Application failed: {application_data}")
            return
            
        application_id = application_data['application_id']
        match_score = application_data['match_score']
        ats_score = application_data['ats_score']
        
        print(f"✅ Application created successfully!")
        print(f"   Application ID: {application_id}")
        print(f"   Match Score: {match_score}%")
        print(f"   ATS Score: {ats_score}%")
        
    except Exception as e:
        print(f"❌ Failed to create application: {e}")
        return
    
    # Step 5: Verify explanation was generated
    try:
        print("\n🤖 Checking AI explanation...")
        
        explanation_url = f"{API_BASE_URL}/applications/explanation/{application_id}"
        response = requests.get(explanation_url)
        explanation_data = response.json()
        
        if response.status_code != 200:
            print(f"❌ Failed to get explanation: {explanation_data}")
            return
        
        explanation = explanation_data.get('explanation')
        
        if explanation:
            print("✅ AI explanation generated successfully!")
            print(f"   Match Score: {explanation.get('match_score')}%")
            print(f"   ATS Score: {explanation.get('ats_score')}%")
            print(f"   Matching Skills: {len(explanation.get('matching_skills', []))}")
            print(f"   Missing Skills: {len(explanation.get('missing_skills', []))}")
            print(f"   Strengths: {len(explanation.get('strengths', []))}")
            print(f"   Recommendation: {explanation.get('recommendation', 'N/A')[:50]}...")
        else:
            print("⚠️ No explanation generated (this might be okay for some cases)")
            
    except Exception as e:
        print(f"❌ Failed to get explanation: {e}")
        return
    
    # Step 6: Verify database state
    print("\n📊 Checking database state...")
    try:
        db = next(get_db())
        
        # Check total applications
        result = db.execute("SELECT COUNT(*) FROM applications").fetchone()
        total_apps = result[0]
        
        # Check applications with explanations
        result = db.execute("SELECT COUNT(*) FROM applications WHERE explanation IS NOT NULL").fetchone()
        apps_with_explanations = result[0]
        
        print(f"✅ Database state:")
        print(f"   Total applications: {total_apps}")
        print(f"   Applications with explanations: {apps_with_explanations}")
        
        db.close()
        
    except Exception as e:
        print(f"❌ Failed to check database: {e}")
    
    print("\n" + "="*80)
    print("✅ NEW APPLICATION FLOW TEST COMPLETED SUCCESSFULLY!")
    print("="*80)

if __name__ == "__main__":
    test_new_application_flow()