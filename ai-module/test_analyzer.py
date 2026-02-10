from resume_analyzer import ResumeAnalyzer

def test_resume_analyzer():
    """
    Test the resume analyzer with sample data
    """
    analyzer = ResumeAnalyzer()
    
    # Sample resume
    resume = """
    John Doe
    Software Engineer
    
    Skills: Java, Spring Boot, MongoDB, React, TypeScript
    Experience: 3 years in full-stack development
    Education: B.Tech Computer Science, CGPA: 8.5
    
    Worked on microservices architecture using Spring Boot.
    Developed REST APIs and integrated with MongoDB database.
    Built responsive frontend using React and TypeScript.
    """
    
    # Sample job description
    job_desc = """
    Looking for Java Spring Boot developer with MongoDB experience.
    Must have React and TypeScript skills.
    2+ years of experience required.
    """
    
    # Calculate match score
    score = analyzer.calculate_match_score(resume, job_desc)
    
    print(f"Match Score: {score}%")
    print(f"Status: {'Good Match' if score > 70 else 'Poor Match'}")
    
    # Test ranking
    applications = [
        {'candidateId': '1', 'resumeText': resume},
        {'candidateId': '2', 'resumeText': 'Python Django developer with PostgreSQL'},
        {'candidateId': '3', 'resumeText': 'Java Spring Boot MongoDB React developer'}
    ]
    
    ranked = analyzer.rank_candidates(applications, job_desc)
    
    print("\nRanked Candidates:")
    for i, candidate in enumerate(ranked, 1):
        print(f"{i}. Candidate {candidate['candidateId']}: {candidate['matchScore']}%")

if __name__ == '__main__':
    test_resume_analyzer()
