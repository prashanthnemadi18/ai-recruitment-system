# ATS Backend

Spring Boot REST API for the ATS system.

## Prerequisites

- Java 17+
- Maven 3.6+
- MongoDB running on localhost:27017

## Setup

```bash
# Install dependencies
mvn clean install

# Run the application
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Applications
- POST `/api/applications` - Submit application
- GET `/api/applications` - Get all applications
- PUT `/api/applications/{id}/shortlist` - Shortlist candidate

### Jobs
- POST `/api/jobs` - Create job posting
- GET `/api/jobs` - Get all jobs

## Configuration

Edit `src/main/resources/application.properties`:

```properties
spring.data.mongodb.uri=mongodb://localhost:27017/ats
server.port=8080
jwt.secret=your-secret-key
ai.module.url=http://localhost:5000
```

## Features

- JWT authentication
- PDF resume parsing (Apache PDFBox)
- Integration with AI module
- MongoDB data persistence
- RESTful API design
