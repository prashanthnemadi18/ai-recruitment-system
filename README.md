# 🚀 AI-Based Recruitment System (ATS)

An intelligent Applicant Tracking System that leverages AI to streamline the recruitment process with automated resume parsing, smart candidate matching, and modern user interfaces.

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [System Architecture](#system-architecture)
- [Installation & Setup](#installation--setup)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)
- [Contributing](#contributing)

## 🎯 Overview

This AI-powered Applicant Tracking System revolutionizes the hiring process by:
- **Automating resume parsing** from PDF files using AI
- **Calculating intelligent match scores** between candidates and job requirements
- **Providing separate dashboards** for HR managers and candidates
- **Streamlining application workflows** with modern, responsive interfaces

## ✨ Features

### 🔐 Authentication & Authorization
- Secure JWT-based authentication
- Role-based access control (HR/Candidate)
- User registration and login system

### 👨‍💼 HR Dashboard
- **Job Management**: Create, edit, and manage job postings
- **Application Review**: View all applications with AI match scores
- **Candidate Shortlisting**: One-click candidate shortlisting
- **Analytics**: Visual insights into recruitment metrics

### 👩‍💻 Candidate Dashboard
- **Job Discovery**: Browse available job opportunities
- **Smart Application**: AI-powered resume parsing and auto-fill
- **Application Tracking**: Monitor application status and match scores
- **Profile Management**: Update personal and professional information

### 🤖 AI-Powered Features
- **PDF Resume Parsing**: Automatically extract candidate information
- **Skill Matching**: Intelligent matching between candidate skills and job requirements
- **Match Score Calculation**: AI-driven compatibility scoring (0-100%)
- **Data Extraction**: Auto-populate forms with resume data

## 🛠️ Technologies Used

### Frontend
- **React 18** - Modern UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **Context API** - State management

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.2** - Application framework
- **Spring Security** - Authentication and authorization
- **Spring Data MongoDB** - Database integration
- **Maven** - Dependency management and build tool
- **JWT (JSON Web Tokens)** - Secure authentication

### Database
- **MongoDB** - NoSQL document database
- **MongoDB Atlas** - Cloud database service

### AI & Document Processing
- **Apache PDFBox** - PDF text extraction
- **Java NLP** - Natural language processing
- **Regex Pattern Matching** - Data extraction algorithms
- **Cosine Similarity** - Match score calculation

### Development Tools
- **Git** - Version control
- **VS Code** - Code editor
- **Postman** - API testing
- **Chrome DevTools** - Frontend debugging

## 🏗️ System Architecture

```
┌─────────────────┐    HTTP/REST API    ┌─────────────────┐
│                 │◄──────────────────►│                 │
│   React Frontend│                     │ Spring Boot     │
│   (Port 3000)   │                     │ Backend         │
│                 │                     │ (Port 8081)     │
└─────────────────┘                     └─────────────────┘
                                                 │
                                                 │ MongoDB Driver
                                                 ▼
                                        ┌─────────────────┐
                                        │                 │
                                        │   MongoDB       │
                                        │   Database      │
                                        │                 │
                                        └─────────────────┘
```

### Key Components:
1. **Frontend Layer**: React-based user interface
2. **API Layer**: RESTful services with Spring Boot
3. **Business Logic**: AI processing and application logic
4. **Data Layer**: MongoDB for persistent storage

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher)
- **Java 17** or higher
- **Maven 3.6+**
- **MongoDB** (local or Atlas)
- **Git**

### 1. Clone Repository
```bash
git clone https://github.com/prashanthnemadi18/ai-recruitment-system.git
cd ai-recruitment-system
```

### 2. Backend Setup
```bash
cd backend

# Configure MongoDB connection in application.properties
# spring.data.mongodb.uri=mongodb://localhost:27017/ats_db

# Build and run
mvn clean install
mvn spring-boot:run
```
Backend will start on `http://localhost:8081`

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```
Frontend will start on `http://localhost:3000`

### 4. Database Setup
- Install MongoDB locally or use MongoDB Atlas
- Update connection string in `backend/src/main/resources/application.properties`
- Database and collections will be created automatically

## 📚 API Documentation

### Authentication Endpoints
```
POST /api/auth/register - User registration
POST /api/auth/login    - User login
```

### Job Management
```
GET    /api/jobs        - Get all jobs
POST   /api/jobs        - Create new job (HR only)
PUT    /api/jobs/{id}   - Update job (HR only)
DELETE /api/jobs/{id}   - Delete job (HR only)
```

### Application Management
```
GET  /api/applications     - Get all applications
POST /api/applications     - Submit job application
PUT  /api/applications/{id}/shortlist - Shortlist candidate
```

### Resume Processing
```
POST /api/resume/parse   - Parse PDF resume and extract data
POST /api/resume/analyze - Calculate match score
```

### User Management
```
GET /api/users/profile - Get user profile
PUT /api/users/profile - Update user profile
```

## 🎨 Screenshots

### Candidate Dashboard
- Modern job browsing interface
- AI-powered application modal
- Application tracking with match scores

### HR Dashboard
- Comprehensive application management
- Candidate shortlisting tools
- Job posting management

### Authentication
- Clean login/register forms
- Role-based redirects

## 🔧 Configuration

### Backend Configuration (`application.properties`)
```properties
# Server Configuration
server.port=8081

# MongoDB Configuration
spring.data.mongodb.uri=mongodb://localhost:27017/ats_db

# File Upload Configuration
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB

# JWT Configuration
jwt.secret=your-secret-key-here
jwt.expiration=86400000
```

### Frontend Configuration
- API base URL: `http://localhost:8081`
- Development server: `http://localhost:3000`

## 🚀 Deployment

### Backend Deployment
```bash
# Build JAR file
mvn clean package

# Run JAR
java -jar target/ats-backend-1.0.0.jar
```

### Frontend Deployment
```bash
# Build for production
npm run build

# Serve static files
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Prashanth Nemadi**
- GitHub: [@prashanthnemadi18](https://github.com/prashanthnemadi18)
- LinkedIn: [Prashanth Nemadi](https://linkedin.com/in/prashanthnemadi)

## 🙏 Acknowledgments

- Spring Boot community for excellent documentation
- React team for the amazing framework
- MongoDB for reliable database solutions
- Apache PDFBox for PDF processing capabilities

---

⭐ **Star this repository if you found it helpful!**