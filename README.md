# AI-Powered Applicant Tracking System (ATS)

A web-based recruitment system with AI resume analysis and candidate ranking.

## Architecture

```
Frontend (React + TypeScript)
    ↓
Backend (Java Spring Boot)
    ↓
AI Module (NLP Resume Analyzer)
    ↓
Database (MongoDB)
```

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript, React.js, Tailwind CSS, TypeScript
- **Backend**: Java Spring Boot, REST APIs, Maven
- **AI/NLP**: Python, Flask, TF-IDF + Cosine Similarity
- **Database**: MongoDB
- **Auth**: JWT (JSON Web Tokens)

## Project Structure

```
/frontend          - React TypeScript application (Vite + Tailwind CSS)
/backend           - Spring Boot REST API
/ai-module         - Python NLP resume analyzer
```

## Prerequisites

- Java 17+
- Maven 3.6+
- Node.js 16+
- Python 3.8+
- MongoDB (running on localhost:27017)

## How to Run the Project

### 1. Start MongoDB
```bash
# Make sure MongoDB is running on localhost:27017
mongod
```

### 2. Run Backend (Spring Boot)
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend will run on `http://localhost:8080`

### 3. Run AI Module (Python Flask)
```bash
cd ai-module
python -m venv venv
venv\Scripts\activate          # On Windows
# source venv/bin/activate     # On Linux/Mac
pip install -r requirements.txt
python app.py
```
AI Module will run on `http://localhost:5000`

### 4. Run Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Frontend will run on `http://localhost:5173`

### 5. Access the Application
Open your browser and go to `http://localhost:5173`

## Getting Started

See individual module READMEs for detailed setup instructions:
- [Frontend Setup](./frontend/README.md)
- [Backend Setup](./backend/README.md)
- [AI Module Setup](./ai-module/README.md)

## Features

### Candidate Side
- Registration & Login
- Resume Upload (PDF)
- Enter Skills, CGPA, Education
- View Application Status

### HR Side
- Create Job Postings
- View Applications
- AI Match Score
- Shortlist Candidates
