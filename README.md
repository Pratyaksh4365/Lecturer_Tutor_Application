# Lecturer Tutor Application

A comprehensive web API for managing lecturer-tutor relationships, job postings, and tutor applications in an educational environment.

## Overview

The Lecturer Tutor Application is a .NET 9 Web API that facilitates the connection between lecturers who need tutoring assistance and qualified tutors. The system manages user authentication, job postings, applications, and the complete workflow from job creation to tutor selection.

## Features

### Core Functionality
- **User Management**: Separate registration and authentication for lecturers and tutors
- **Course Management**: Lecturers can create and manage courses
- **Job Posting**: Lecturers can post tutoring jobs with specific requirements
- **Application System**: Tutors can apply for jobs with detailed profiles
- **Application Processing**: Accept/reject applications with ranking system
- **Data Persistence**: SQLite database with Entity Framework Core

### Key Capabilities
- RESTful API design with comprehensive CRUD operations
- JSON serialization for complex data types (skills, credentials, rankings)
- Robust error handling and validation
- Automated database migrations
- Comprehensive test coverage

## Technology Stack

- **Framework**: .NET 9
- **Database**: SQLite with Entity Framework Core
- **Authentication**: BCrypt password hashing
- **API Documentation**: OpenAPI/Swagger
- **Testing**: Postman collections with Newman CLI support
- **Architecture**: Clean Architecture with service layer pattern

## Project Structure

```
Lecturer_Tutor_Application/
├── Applications/
│   ├── DTOs/                    # Data Transfer Objects
│   │   ├── Applications/
│   │   ├── Auth/
│   │   ├── Jobs/
│   │   ├── Lecturers/
│   │   └── Tutors/
│   └── Services/                # Business Logic Layer
│       ├── Applications/
│       ├── AuthService/
│       ├── Jobs/
│       ├── Lecturers/
│       └── Tutors/
├── Controllers/                 # API Controllers
├── Data/                        # Database Context & Configurations
│   ├── Configurations/
│   └── Migrations/
├── Models/                      # Domain Models
│   └── MainModels/
└── Properties/
```

## Getting Started

### Prerequisites
- .NET 9 SDK
- SQLite
- Node.js (for Newman testing - optional)

### Installation



1. **Restore dependencies**
   ```bash
   dotnet restore
   ```

2. **Run database migrations**
   ```bash
   dotnet ef database update
   ```

3. **Start the application**
   ```bash
   cd Lecturer_Tutor_Application
   dotnet run
   ```

The API will be available at `http://localhost:5152`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new lecturer or tutor
- `POST /api/auth/login` - User authentication

### Lecturers
- `GET /api/lecturer` - Get all lecturers
- `GET /api/lecturer/{id}` - Get lecturer by ID
- `POST /api/lecturer` - Create new lecturer
- `PUT /api/lecturer/{id}` - Update lecturer
- `GET /api/lecturer/{id}/jobs` - Get lecturer's jobs
- `GET /api/lecturer/{id}/courses` - Get lecturer's courses
- `POST /api/lecturer/{id}/courses` - Add course to lecturer
- `DELETE /api/lecturer/{id}/courses/{courseId}` - Remove course

### Tutors
- `GET /api/tutors` - Get all tutors
- `GET /api/tutors/{id}` - Get tutor by ID
- `POST /api/tutors` - Create new tutor
- `PUT /api/tutors/{id}` - Update tutor
- `GET /api/tutors/{id}/applications` - Get tutor's applications

### Jobs
- `GET /api/job` - Get all jobs
- `GET /api/job/{id}` - Get job by ID
- `POST /api/job` - Create new job
- `PUT /api/job/{id}` - Update job
- `PUT /api/job/{id}/ranking` - Update application ranking
- `GET /api/job/{id}/applications` - Get job applications

### Applications
- `GET /api/application` - Get all applications
- `GET /api/application/{id}` - Get application by ID
- `POST /api/application` - Create new application
- `PUT /api/application/{id}` - Update application
- `POST /api/application/{id}/accept` - Accept application
- `POST /api/application/{id}/reject` - Reject application
- `POST /api/application/{id}/courses/{courseId}` - Add course to application

## Database Schema

### Core Entities

**Lecturer**
- Id, FirstName, LastName, Email, PasswordHash
- Relationships: Jobs (1:N), Courses (N:N)

**Tutor**
- Id, FirstName, LastName, Email, PasswordHash, DateJoined, Selections
- Relationships: Applications (1:N)

**Course**
- Id, CourseName, CourseCode
- Relationships: Lecturers (N:N), Jobs (1:N), Applications (N:N)

**Job**
- Id, CourseId, LecturerId, Description, SessionType, Ranking
- Relationships: Course (N:1), Lecturer (N:1), Applications (1:N)

**Application**
- Id, Skills, AcademicCredentials, Description, Status, Availability, Comments
- Relationships: Tutor (N:1), Job (N:1), Courses (N:N)

## Testing

### Automated API Testing

The project includes comprehensive Postman collections for automated testing:

1. **Install Newman (Postman CLI)**
   ```bash
   npm install -g newman
   ```

### Test Coverage

The test suite includes:
- **Setup Tests**: Automatic prerequisite data creation
- **CRUD Operations**: Complete create, read, update, delete testing
- **Business Logic**: Application workflow testing
- **Error Handling**: Invalid data and edge case testing
- **Integration Tests**: End-to-end workflow validation

### Manual Testing

Import `Lecturer_Tutor_Application_Clean_Tests.postman_collection.json` into Postman for manual testing with a complete test workflow.

## Configuration

### Database Configuration
The application uses SQLite by default. Connection string and database settings can be configured in `appsettings.json`.

### Environment Settings
- **Development**: `appsettings.Development.json`
- **Production**: `appsettings.json`

## Development Guidelines

### Code Structure
- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic and data operations
- **DTOs**: Define API contracts and data transfer
- **Models**: Represent domain entities
- **Configurations**: Entity Framework mappings and constraints

### Best Practices
- Repository pattern implementation through services
- Dependency injection for loose coupling
- Comprehensive error handling with meaningful messages
- Input validation and sanitization
- Proper HTTP status code usage



**Version**: 1.0.0  
**Last Updated**: October 2025  
**Minimum Requirements**: .NET 9, SQLite 3.0+

