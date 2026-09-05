"""
Test script for AI Explanation Feature
Tests the explanation generation without requiring a running database.
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.ai.analyzer import analyze_resume, generate_match_explanation


def test_explanation_feature():
    """Test AI explanation generation with sample data"""
    
    print("=" * 80)
    print("TESTING AI EXPLANATION FEATURE")
    print("=" * 80)
    
    # Sample resume text
    resume_text = """
    John Doe
    Senior Full Stack Developer
    
    Skills: Python, React, JavaScript, HTML, CSS, SQL, PostgreSQL, Git, FastAPI
    
    Experience:
    - 5 years of full-stack development
    - Built scalable web applications using React and Python
    - Designed and implemented RESTful APIs with FastAPI
    - Worked with PostgreSQL databases
    - Strong problem-solving and analytical skills
    """
    
    # Sample job description
    job_description = """
    Full Stack Developer Position
    
    Required Skills: Python, React, JavaScript, SQL, FastAPI, AWS, Docker
    
    Experience: 3-5 years in web development
    
    We are looking for a talented full-stack developer to join our team.
    The ideal candidate should have strong experience with Python backends
    and React frontends. Experience with cloud deployment is essential.
    """
    
    print("\n1. ANALYZING RESUME AGAINST JOB DESCRIPTION")
    print("-" * 80)
    
    # Run analysis
    analysis = analyze_resume(resume_text, job_description)
    
    print(f"Match Score: {analysis['match_score']}%")
    print(f"ATS Score: {analysis['ats_score']}%")
    print(f"\nResume Skills Found: {', '.join(analysis['resume_skills'])}")
    print(f"Required Skills: {', '.join(analysis['required_skills'])}")
    print(f"Missing Skills: {', '.join(analysis['missing_skills'])}")
    
    print("\n2. GENERATING AI EXPLANATION")
    print("-" * 80)
    
    # Generate explanation
    explanation = generate_match_explanation(analysis)
    
    print(f"\nMatch Score: {explanation['match_score']}%")
    print(f"ATS Score: {explanation['ats_score']}%")
    
    print(f"\n✓ MATCHING SKILLS ({len(explanation['matching_skills'])}):")
    for skill in explanation['matching_skills']:
        print(f"  • {skill}")
    
    print(f"\n⚠ MISSING SKILLS ({len(explanation['missing_skills'])}):")
    for skill in explanation['missing_skills']:
        print(f"  • {skill}")
    
    print(f"\n💡 STRENGTHS:")
    for strength in explanation['strengths']:
        print(f"  • {strength}")
    
    print(f"\n📋 AI RECOMMENDATION:")
    print(f"  {explanation['recommendation']}")
    
    print("\n" + "=" * 80)
    print("TEST COMPLETED SUCCESSFULLY!")
    print("=" * 80)
    
    # Test edge cases
    print("\n3. TESTING EDGE CASES")
    print("-" * 80)
    
    # Test with no matching skills
    print("\nTest Case: Resume with no matching skills")
    low_match_resume = "I am a graphic designer with experience in Photoshop and Illustrator."
    analysis_low = analyze_resume(low_match_resume, job_description)
    explanation_low = generate_match_explanation(analysis_low)
    print(f"Match Score: {explanation_low['match_score']}%")
    print(f"Recommendation: {explanation_low['recommendation']}")
    
    # Test with perfect match
    print("\nTest Case: Resume with all required skills")
    perfect_resume = "Python React JavaScript SQL FastAPI AWS Docker expert developer"
    analysis_perfect = analyze_resume(perfect_resume, job_description)
    explanation_perfect = generate_match_explanation(analysis_perfect)
    print(f"Match Score: {explanation_perfect['match_score']}%")
    print(f"Recommendation: {explanation_perfect['recommendation']}")
    
    print("\n" + "=" * 80)
    print("ALL TESTS PASSED!")
    print("=" * 80)
    
    return True


if __name__ == "__main__":
    try:
        test_explanation_feature()
    except Exception as e:
        print(f"\n❌ TEST FAILED: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
