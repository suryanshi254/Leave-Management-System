# Leave Management System (LMS)

A full-stack enterprise Leave Management System built using **ASP.NET Core Web API**, **React.js**, and **SQL Server**. The application supports secure role-based access for Employees, Managers, and HR, enabling complete leave lifecycle management from request submission to approval and policy administration.

---

## Features

### Authentication & Authorization
- JWT-based authentication
- Role-based authorization (Employee, Manager, HR)
- Secure API endpoints
- Protected React routes

### Employee Module
- Employee Login
- Apply for Leave
- View Leave History
- View Dashboard
- View Leave Balance
- Quarterly leave balance updates

### Manager Module
- View pending leave requests
- Approve or Reject leave requests
- Add approval remarks
- Team Leave Calendar
- Dashboard with live pending requests

### HR Module
- Employee Management (CRUD)
- Leave Policy Management
- Holiday Calendar Management
- Leave Balance Administration
- Reports Dashboard
- Quarterly Leave Unlock System
- Recent Leave Requests Dashboard

---

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS

### Backend
- ASP.NET Core Web API (.NET 8)
- C#
- Repository-Service Pattern
- Entity Framework Core
- JWT Authentication

### Database
- Microsoft SQL Server

### Tools
- Swagger
- Git
- GitHub
- Visual Studio
- VS Code
- Postman

---

## System Architecture

```
React Frontend
        │
        ▼
ASP.NET Core Web API
        │
Repository-Service Pattern
        │
Entity Framework Core
        │
SQL Server
```

---

## Project Structure

```
Leave-Management-System
│
├── Frontend (React)
│   ├── Components
│   ├── Layouts
│   ├── Pages
│   ├── Services
│   └── Routes
│
├── Backend (.NET Web API)
│   ├── Controllers
│   ├── Services
│   ├── Repositories
│   ├── DTOs
│   ├── Domain Models
│   ├── Data
│   └── Middleware
│
└── SQL Server Database
```

---

## Design Patterns Used

- Repository Pattern
- Service Layer Pattern
- Dependency Injection
- DTO Pattern
- RESTful API Design

---

## Database

Main Entities

- Users
- Roles
- Leave Requests
- Leave Policies
- Leave Balances
- Holiday Calendar

Relationships

```
Role
  │
  ├── Users
          │
          ├── Leave Requests
          ├── Leave Balance

Leave Policy

Holiday Calendar
```

---

## API Highlights

### Authentication

```
POST /api/Auth/Login
```

### Employee

```
GET    /api/Employee/MyLeaves
POST   /api/Employee/LeaveRequest
GET    /api/Employee/Dashboard
```

### Manager

```
GET    /api/Manager/PendingLeaves
PUT    /api/Manager/{id}/Approve
PUT    /api/Manager/{id}/Reject
GET    /api/Manager/TeamCalendar
```

### HR

```
GET    /api/HR/Employees
POST   /api/HR/Employees
PUT    /api/HR/Employees/{id}
DELETE /api/HR/Employees/{id}

GET    /api/HR/Holidays
POST   /api/HR/Holidays

GET    /api/HR/LeavePolicy
PUT    /api/HR/LeavePolicy

GET    /api/HR/Reports

GET    /api/HR/LeaveBalances

POST   /api/HR/UnlockQuarter/{quarter}
```

---

## Security

- JWT Bearer Authentication
- Role-Based Authorization
- Protected API Endpoints
- Secure Password Storage Architecture
- Separation of DTOs and Domain Models

---

## Key Functionalities

- End-to-end Leave Approval Workflow
- Automated Leave Balance Updates
- Quarterly Leave Unlock Mechanism
- Dynamic Dashboards
- Role-specific Navigation
- Leave Policy Administration
- Holiday Management
- Real-time Leave Status Tracking

---

## Installation

### Clone Repository

```bash
git clone https://github.com/<your-username>/Leave-Management-System.git
```

### Backend

```bash
cd Backend
```

Restore packages

```bash
dotnet restore
```

Run

```bash
dotnet run
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

---

## Future Enhancements

- Email Notifications
- Calendar Integration
- Leave Conflict Detection
- File Attachments for Leave Requests
- Analytics Dashboard
- Docker Deployment
- CI/CD Pipeline
- Unit & Integration Testing

---

## Learning Outcomes

This project demonstrates practical implementation of

- Full Stack Development
- REST API Design
- JWT Authentication
- Repository-Service Architecture
- Entity Framework Core
- SQL Server Database Design
- React State Management
- Secure Role-Based Access Control
- Enterprise Software Design Principles

---

## Author

**Suryanshi Singh**

B.Tech Computer Science Engineering

VIT Chennai

GitHub: https://github.com/Suryanshi254

LinkedIn: *(Add your LinkedIn profile)*

---
