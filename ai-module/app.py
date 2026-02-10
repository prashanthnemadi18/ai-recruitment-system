from flask import Flask, request, jsonify
from flask_cors import CORS
from resume_analyzer import ResumeAnalyzer
import PyPDF2
import io
import re
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend
analyzer = ResumeAnalyzer()

def extract_text_from_pdf(pdf_file):
    """Extract text from PDF file"""
    try:
        pdf_reader = PyPDF2.PdfReader(pdf_file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text()
        return text
    except Exception as e:
        return str(e)

def parse_resume_data(text):
    """Parse resume text and extract structured data"""
    data = {
        'name': '',
        'email': '',
        'phone': '',
        'skills': [],
        'education': '',
        'experience': '',
        'about': '',
        'location': ''
    }
    
    # Extract email
    email_pattern = r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b'
    emails = re.findall(email_pattern, text)
    if emails:
        data['email'] = emails[0]
    
    # Extract phone
    phone_pattern = r'[\+\(]?[1-9][0-9 .\-\(\)]{8,}[0-9]'
    phones = re.findall(phone_pattern, text)
    if phones:
        data['phone'] = phones[0]
    
    # Extract name (usually first line)
    lines = [line.strip() for line in text.split('\n') if line.strip()]
    if lines:
        data['name'] = lines[0]
    
    # Extract skills (common keywords)
    skill_keywords = ['java', 'python', 'javascript', 'react', 'angular', 'node', 
                     'spring', 'mongodb', 'sql', 'aws', 'docker', 'kubernetes',
                     'html', 'css', 'typescript', 'git', 'rest', 'api', 'flask',
                     'django', 'vue', 'express', 'postgresql', 'mysql']
    
    text_lower = text.lower()
    found_skills = []
    for skill in skill_keywords:
        if skill in text_lower:
            found_skills.append(skill.capitalize())
    data['skills'] = list(set(found_skills))
    
    # Extract education
    education_keywords = ['bachelor', 'master', 'phd', 'b.tech', 'm.tech', 'bsc', 'msc', 'degree', 'university', 'college']
    for line in lines:
        line_lower = line.lower()
        if any(keyword in line_lower for keyword in education_keywords):
            data['education'] = line
            break
    
    # Extract experience (look for years)
    exp_pattern = r'(\d+)\+?\s*(?:years?|yrs?)'
    exp_match = re.search(exp_pattern, text_lower)
    if exp_match:
        data['experience'] = exp_match.group(1) + ' years'
    
    # Extract location
    location_keywords = ['location:', 'address:', 'city:']
    for line in lines:
        line_lower = line.lower()
        if any(keyword in line_lower for keyword in location_keywords):
            data['location'] = line.split(':', 1)[1].strip() if ':' in line else line
            break
    
    # Extract summary/about
    summary_keywords = ['summary', 'objective', 'profile', 'about']
    for i, line in enumerate(lines):
        line_lower = line.lower()
        if any(keyword in line_lower for keyword in summary_keywords):
            # Get next 2-3 lines as summary
            data['about'] = ' '.join(lines[i+1:i+4]) if i+1 < len(lines) else ''
            break
    
    return data

@app.route('/api/parse-resume', methods=['POST'])
def parse_resume():
    """Parse uploaded resume and extract information"""
    try:
        if 'resume' not in request.files:
            return jsonify({'error': 'No resume file provided'}), 400
        
        file = request.files['resume']
        
        # Extract text from PDF
        text = extract_text_from_pdf(io.BytesIO(file.read()))
        
        # Parse structured data
        parsed_data = parse_resume_data(text)
        parsed_data['resumeText'] = text
        
        return jsonify({
            'status': 'success',
            'data': parsed_data
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/analyze', methods=['POST'])
def analyze_resume():
    """
    Analyze resume and calculate match score with job description
    """
    try:
        data = request.json
        resume_text = data.get('resumeText')
        job_id = data.get('jobId')
        
        # Get job description from database (simplified)
        job_description = get_job_description(job_id)
        
        # Calculate match score using NLP
        match_score = analyzer.calculate_match_score(resume_text, job_description)
        
        return jsonify({
            'matchScore': match_score,
            'status': 'success'
        })
    except Exception as e:
        return jsonify({
            'error': str(e),
            'status': 'failed'
        }), 500

@app.route('/api/train', methods=['POST'])
def train_model():
    """
    Train the NLP model with sample data
    """
    try:
        analyzer.train_model()
        return jsonify({
            'message': 'Model trained successfully',
            'status': 'success'
        })
    except Exception as e:
        return jsonify({
            'error': str(e),
            'status': 'failed'
        }), 500

def get_job_description(job_id):
    """
    Fetch job description from database
    TODO: Implement MongoDB connection
    """
    # Placeholder - replace with actual DB query
    return "Java Spring Boot MongoDB React TypeScript developer with 2+ years experience"

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
