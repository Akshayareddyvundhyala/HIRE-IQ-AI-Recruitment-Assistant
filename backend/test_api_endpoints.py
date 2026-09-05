"""
API Endpoint Testing Script for AI Explanation Feature
Tests the actual API endpoints (requires running backend server)
"""

import requests
import json


BASE_URL = "http://localhost:8000"


def print_section(title):
    """Print formatted section header"""
    print("\n" + "=" * 80)
    print(title)
    print("=" * 80)


def test_explanation_endpoint():
    """Test the explanation endpoint"""
    print_section("Testing: GET /applications/explanation/{application_id}")
    
    # Test with application ID 1
    application_id = 1
    
    try:
        response = requests.get(f"{BASE_URL}/applications/explanation/{application_id}")
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            explanation = data.get("explanation", {})
            
            print(f"\n✓ Application ID: {data.get('application_id')}")
            print(f"✓ Match Score: {explanation.get('match_score')}%")
            print(f"✓ ATS Score: {explanation.get('ats_score')}%")
            print(f"\nMatching Skills: {', '.join(explanation.get('matching_skills', []))}")
            print(f"Missing Skills: {', '.join(explanation.get('missing_skills', []))}")
            print(f"\nStrengths:")
            for strength in explanation.get('strengths', []):
                print(f"  • {strength}")
            print(f"\nRecommendation: {explanation.get('recommendation')}")
            
            return True
        elif response.status_code == 404:
            print("⚠ Application not found (this is expected if no applications exist yet)")
            return True
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            print(response.text)
            return False
            
    except requests.exceptions.ConnectionError:
        print("❌ Connection Error: Is the backend server running?")
        print("   Start it with: cd backend && uvicorn app.main:main --reload")
        return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False


def test_applicants_with_explanation():
    """Test applicants endpoint with explanation parameter"""
    print_section("Testing: GET /applicants/job/{job_id}?include_explanation=true")
    
    job_id = 1
    
    try:
        response = requests.get(
            f"{BASE_URL}/applicants/job/{job_id}",
            params={"include_explanation": True}
        )
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"\n✓ Job ID: {data.get('job_id')}")
            print(f"✓ Total Applicants: {data.get('total_applicants')}")
            
            applicants = data.get('applicants', [])
            if applicants:
                print(f"\nFirst Applicant:")
                applicant = applicants[0]
                print(f"  Application ID: {applicant.get('application_id')}")
                print(f"  Match Score: {applicant.get('match_score')}%")
                print(f"  Has Explanation: {'explanation' in applicant}")
                
                if 'explanation' in applicant:
                    exp = applicant['explanation']
                    print(f"  Recommendation: {exp.get('recommendation')}")
            else:
                print("\n⚠ No applicants found for this job")
            
            return True
        elif response.status_code == 404:
            print("⚠ No applicants found (this is expected if no applications exist yet)")
            return True
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            print(response.text)
            return False
            
    except requests.exceptions.ConnectionError:
        print("❌ Connection Error: Is the backend server running?")
        return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False


def test_ranking_with_explanation():
    """Test ranking endpoint with explanation parameter"""
    print_section("Testing: GET /ranking/job/{job_id}?include_explanation=true")
    
    job_id = 1
    
    try:
        response = requests.get(
            f"{BASE_URL}/ranking/job/{job_id}",
            params={"include_explanation": True}
        )
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"\n✓ Job ID: {data.get('job_id')}")
            print(f"✓ Total Candidates: {data.get('total_candidates')}")
            
            ranking = data.get('ranking', [])
            if ranking:
                print(f"\nTop Ranked Candidate:")
                candidate = ranking[0]
                print(f"  Rank: {candidate.get('rank')}")
                print(f"  Match Score: {candidate.get('match_score')}%")
                print(f"  Has Explanation: {'explanation' in candidate}")
                
                if 'explanation' in candidate:
                    exp = candidate['explanation']
                    print(f"  Matching Skills: {len(exp.get('matching_skills', []))}")
                    print(f"  Missing Skills: {len(exp.get('missing_skills', []))}")
            else:
                print("\n⚠ No candidates found for this job")
            
            return True
        elif response.status_code == 404:
            print("⚠ No applications found (this is expected if no applications exist yet)")
            return True
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            print(response.text)
            return False
            
    except requests.exceptions.ConnectionError:
        print("❌ Connection Error: Is the backend server running?")
        return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False


def main():
    """Run all API tests"""
    print_section("AI EXPLANATION FEATURE - API ENDPOINT TESTS")
    print(f"Testing against: {BASE_URL}")
    
    results = []
    
    # Test each endpoint
    results.append(("Explanation Endpoint", test_explanation_endpoint()))
    results.append(("Applicants with Explanation", test_applicants_with_explanation()))
    results.append(("Ranking with Explanation", test_ranking_with_explanation()))
    
    # Summary
    print_section("TEST SUMMARY")
    
    for test_name, passed in results:
        status = "✓ PASS" if passed else "❌ FAIL"
        print(f"{status}: {test_name}")
    
    all_passed = all(result[1] for result in results)
    
    if all_passed:
        print("\n✅ All API endpoint tests passed!")
    else:
        print("\n⚠ Some tests failed or endpoints not ready yet")
    
    print("\nNote: 404 responses are acceptable if no data exists yet.")
    print("Create an application by applying for a job to test with real data.")
    
    return all_passed


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\nTests interrupted by user")
    except Exception as e:
        print(f"\n❌ Test suite failed: {e}")
        import traceback
        traceback.print_exc()
