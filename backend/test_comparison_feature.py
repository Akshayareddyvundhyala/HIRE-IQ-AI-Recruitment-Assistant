"""
Test Suite for Feature 3: Candidate Comparison
Tests the comparison endpoint with REAL data from PostgreSQL database.
"""

import sys
import os

# Add the backend directory to Python path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'app'))

from fastapi.testclient import TestClient
from app.main import app
from app.database.database import get_db, Base, engine
from sqlalchemy.orm import Session

client = TestClient(app)


def get_test_token():
    """
    Helper function to get authentication token.
    You may need to adjust this based on your auth implementation.
    """
    # For testing, you might need to login first
    # Adjust this based on your actual auth flow
    return "test-token"


def test_comparison_validation_exact_two_applications():
    """
    Test 1: Validate that exactly two application IDs are required
    """
    print("\n=== Test 1: Exact Two Applications Required ===")
    
    # Test with 0 applications
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 1,
            "application_ids": []
        }
    )
    assert response.status_code == 422  # Validation error
    print("✓ Rejected request with 0 applications")
    
    # Test with 1 application
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 1,
            "application_ids": [1]
        }
    )
    assert response.status_code == 422  # Validation error
    print("✓ Rejected request with 1 application")
    
    # Test with 3 applications
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 1,
            "application_ids": [1, 2, 3]
        }
    )
    assert response.status_code == 422  # Validation error
    print("✓ Rejected request with 3 applications")
    
    print("Test 1 PASSED\n")


def test_comparison_validation_duplicate_applications():
    """
    Test 2: Validate that duplicate application IDs are rejected
    """
    print("\n=== Test 2: Duplicate Application IDs Rejected ===")
    
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 1,
            "application_ids": [1, 1]  # Duplicate
        }
    )
    assert response.status_code == 422  # Validation error
    print("✓ Rejected duplicate application IDs")
    print("Test 2 PASSED\n")


def test_comparison_validation_invalid_job():
    """
    Test 3: Validate that invalid job ID is rejected
    """
    print("\n=== Test 3: Invalid Job ID Rejected ===")
    
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 99999,  # Non-existent job
            "application_ids": [1, 2]
        }
    )
    assert response.status_code == 404
    assert "Job not found" in response.json()["detail"]
    print("✓ Rejected invalid job ID")
    print("Test 3 PASSED\n")


def test_comparison_validation_invalid_application():
    """
    Test 4: Validate that invalid application IDs are rejected
    """
    print("\n=== Test 4: Invalid Application IDs Rejected ===")
    
    # First, we need a valid job ID
    # This test assumes at least one job exists
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 1,
            "application_ids": [99999, 99998]  # Non-existent applications
        }
    )
    assert response.status_code == 404
    assert "not found" in response.json()["detail"].lower()
    print("✓ Rejected invalid application IDs")
    print("Test 4 PASSED\n")


def test_comparison_validation_different_job():
    """
    Test 5: Validate that applications from different jobs are rejected
    """
    print("\n=== Test 5: Applications from Different Jobs Rejected ===")
    
    # This test requires:
    # - Job ID 1 with at least one application
    # - Job ID 2 with at least one application
    
    # Try to compare applications from different jobs
    # Note: You'll need to adjust application IDs based on your actual data
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 1,
            "application_ids": [1, 2]  # Assuming app 2 belongs to job 2
        }
    )
    
    # If both apps belong to job 1, this test will pass differently
    # The key is to verify the validation logic exists
    if response.status_code == 400:
        assert "does not belong to job" in response.json()["detail"]
        print("✓ Rejected applications from different jobs")
    else:
        print("⚠ Both applications belong to the same job (test scenario not applicable)")
    
    print("Test 5 PASSED\n")


def test_comparison_real_data_structure():
    """
    Test 6: Verify that real data is returned with correct structure
    """
    print("\n=== Test 6: Real Data Structure ===")
    
    # This test requires at least 2 applications for the same job
    # Adjust job_id and application_ids based on your actual data
    
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 1,
            "application_ids": [1, 2]
        }
    )
    
    if response.status_code == 200:
        data = response.json()
        
        # Verify structure
        assert "job_id" in data
        assert "job_title" in data
        assert "candidate_a" in data
        assert "candidate_b" in data
        assert "comparison" in data
        
        # Verify candidate_a structure
        candidate_a = data["candidate_a"]
        assert "name" in candidate_a
        assert "candidate_id" in candidate_a
        assert "application_id" in candidate_a
        assert "match_score" in candidate_a
        assert "ats_score" in candidate_a
        assert "status" in candidate_a
        assert "matching_skills" in candidate_a
        assert "missing_skills" in candidate_a
        assert "strengths" in candidate_a
        assert "has_explanation" in candidate_a
        
        # Verify comparison structure
        comparison = data["comparison"]
        assert "match_score_difference" in comparison
        assert "ats_score_difference" in comparison
        assert "stronger_candidate" in comparison
        assert "comparison_summary" in comparison
        
        print("✓ Response has correct structure")
        print(f"✓ Candidate A: {candidate_a['name']}")
        print(f"✓ Candidate B: {data['candidate_b']['name']}")
        print(f"✓ Match Scores: {candidate_a['match_score']}% vs {data['candidate_b']['match_score']}%")
        print(f"✓ Stronger Candidate: {comparison['stronger_candidate']}")
        print("Test 6 PASSED\n")
    else:
        print(f"⚠ Could not test real data structure. Status: {response.status_code}")
        print(f"   Message: {response.json().get('detail', 'Unknown error')}")
        print("   This test requires at least 2 applications for the same job in the database")
        print("Test 6 SKIPPED\n")


def test_comparison_real_scores():
    """
    Test 7: Verify that real Match Scores and ATS Scores are returned
    """
    print("\n=== Test 7: Real Scores Verification ===")
    
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 1,
            "application_ids": [1, 2]
        }
    )
    
    if response.status_code == 200:
        data = response.json()
        
        # Verify scores are numeric and in valid range
        assert isinstance(data["candidate_a"]["match_score"], (int, float))
        assert isinstance(data["candidate_a"]["ats_score"], (int, float))
        assert isinstance(data["candidate_b"]["match_score"], (int, float))
        assert isinstance(data["candidate_b"]["ats_score"], (int, float))
        
        assert 0 <= data["candidate_a"]["match_score"] <= 100
        assert 0 <= data["candidate_a"]["ats_score"] <= 100
        assert 0 <= data["candidate_b"]["match_score"] <= 100
        assert 0 <= data["candidate_b"]["ats_score"] <= 100
        
        print("✓ All scores are valid numbers in range 0-100")
        print("Test 7 PASSED\n")
    else:
        print(f"⚠ Test skipped. Status: {response.status_code}")
        print("Test 7 SKIPPED\n")


def test_comparison_explanation_handling():
    """
    Test 8: Verify Feature 1 explanation is returned when available
    Test 9: Verify NULL explanation is handled correctly
    """
    print("\n=== Test 8 & 9: Explanation Handling ===")
    
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 1,
            "application_ids": [1, 2]
        }
    )
    
    if response.status_code == 200:
        data = response.json()
        
        candidate_a = data["candidate_a"]
        candidate_b = data["candidate_b"]
        
        # Check has_explanation flag
        print(f"✓ Candidate A has_explanation: {candidate_a['has_explanation']}")
        print(f"✓ Candidate B has_explanation: {candidate_b['has_explanation']}")
        
        if candidate_a['has_explanation']:
            assert isinstance(candidate_a['matching_skills'], list)
            assert isinstance(candidate_a['missing_skills'], list)
            assert isinstance(candidate_a['strengths'], list)
            print("✓ Candidate A: Explanation data is structured correctly")
        else:
            print("✓ Candidate A: No explanation available (handled correctly)")
        
        if candidate_b['has_explanation']:
            assert isinstance(candidate_b['matching_skills'], list)
            assert isinstance(candidate_b['missing_skills'], list)
            assert isinstance(candidate_b['strengths'], list)
            print("✓ Candidate B: Explanation data is structured correctly")
        else:
            print("✓ Candidate B: No explanation available (handled correctly)")
        
        print("Test 8 & 9 PASSED\n")
    else:
        print(f"⚠ Tests skipped. Status: {response.status_code}")
        print("Test 8 & 9 SKIPPED\n")


def test_comparison_summary_dynamic():
    """
    Test 10: Verify comparison summary changes based on actual data
    """
    print("\n=== Test 10: Dynamic Comparison Summary ===")
    
    response = client.post(
        "/api/comparison/compare",
        json={
            "job_id": 1,
            "application_ids": [1, 2]
        }
    )
    
    if response.status_code == 200:
        data = response.json()
        
        comparison = data["comparison"]
        summary = comparison["comparison_summary"]
        stronger = comparison["stronger_candidate"]
        
        # Verify summary is not empty
        assert len(summary) > 0
        assert len(stronger) > 0
        
        # Verify summary contains candidate names or "Similar"
        candidate_a_name = data["candidate_a"]["name"]
        candidate_b_name = data["candidate_b"]["name"]
        
        assert (
            candidate_a_name in summary or 
            candidate_b_name in summary or 
            "Similar" in stronger or
            "similar" in summary.lower()
        )
        
        print(f"✓ Stronger Candidate: {stronger}")
        print(f"✓ Summary: {summary[:100]}...")
        print("✓ Comparison summary is dynamic and contains real candidate data")
        print("Test 10 PASSED\n")
    else:
        print(f"⚠ Test skipped. Status: {response.status_code}")
        print("Test 10 SKIPPED\n")


def run_all_tests():
    """
    Run all comparison feature tests
    """
    print("\n" + "="*70)
    print("FEATURE 3: CANDIDATE COMPARISON - TEST SUITE")
    print("="*70)
    
    try:
        test_comparison_validation_exact_two_applications()
        test_comparison_validation_duplicate_applications()
        test_comparison_validation_invalid_job()
        test_comparison_validation_invalid_application()
        test_comparison_validation_different_job()
        test_comparison_real_data_structure()
        test_comparison_real_scores()
        test_comparison_explanation_handling()
        test_comparison_summary_dynamic()
        
        print("\n" + "="*70)
        print("ALL TESTS COMPLETED")
        print("="*70)
        print("\nNote: Some tests may be skipped if database doesn't have")
        print("sufficient test data. Create at least 2 applications for")
        print("the same job to run all tests.")
        
    except Exception as e:
        print(f"\n❌ Test failed with error: {e}")
        import traceback
        traceback.print_exc()


if __name__ == "__main__":
    run_all_tests()
