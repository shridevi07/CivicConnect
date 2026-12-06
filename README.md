# CivicConnect – Smart Community Issue Management System

CivicConnect is a full-stack web application designed to simplify the reporting and management of local civic issues. It connects citizens with administrators through a centralized platform where complaints can be reported, assigned, tracked, and resolved.

## Project Overview

Citizens can report civic problems such as potholes, garbage accumulation, water leakage, broken streetlights, and drainage issues. Administrators can manage complaints, assign departments, update complaint statuses, and monitor progress.

## Key Features

### Citizen Module
- Secure registration and login.
- Report civic issues with descriptions and categories.
- Upload complaint images.
- Capture geographical location.
- View submitted complaints.
- Track complaint status.
- View complaint details and status history.

### Admin Module
- Secure administrator login.
- Dashboard with complaint analytics.
- View and manage all complaints.
- Assign complaints to relevant departments.
- Update complaint status.
- Add remarks and maintain complaint history.
- Manage departments.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- Recharts
- Lucide React
- React Leaflet

**Backend**
- Java 21
- Spring Boot 3.5
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- BCrypt Password Encryption
- Maven

**Database and Services**
- MySQL 8
- Cloudinary for image storage
- OpenStreetMap for map tiles

## Application Architecture

```text
                 CivicConnect
                      |
          +-----------+-----------+
          |                       |
      React.js                Spring Boot
      Frontend                  Backend
          |                       |
          |                 REST APIs
          |                       |
          +---------- HTTP -------+
                                  |
                     +------------+------------+
                     |            |            |
                   MySQL        JWT        Cloudinary
                 Database   Security      Image Storage
```

## Project Structure

```text
CivicConnect/
|
|-- backend/
|   |-- src/main/java/com/civicconnect/
|   |   |-- config/
|   |   |-- controller/
|   |   |-- dto/
|   |   |-- entity/
|   |   |-- exception/
|   |   |-- repository/
|   |   |-- security/
|   |   |-- service/
|   |
|   |-- src/main/resources/
|   |-- pom.xml
|
|-- frontend/
|   |-- public/
|   |-- src/
|       |-- assets/
|       |-- context/
|       |-- pages/
|       |-- routes/
|       |-- services/
|   |-- package.json
|
|-- .gitignore
|-- README.md
```

## Getting Started

### Prerequisites

Install the following:
- Java 21 or later
- Node.js and npm
- MySQL 8
- Git
- VS Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/shridevi07/CivicConnect.git
cd CivicConnect
```

### 2. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE civicconnect;
```

Configure your local database connection in the backend's `application.properties`.

### 3. Backend Setup

Open a terminal:

```bash
cd backend
```

Configure the required environment variables:
- `JWT_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Configure your local MySQL connection in `application.properties`.

Run the backend:

```bash
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```properties
VITE_API_BASE_URL=http://localhost:8080/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## API Overview

| Module | Endpoint |
|---|---|
| Authentication | `/api/auth/register` |
| Authentication | `/api/auth/login` |
| Complaints | `/api/complaints` |
| My Complaints | `/api/complaints/my` |
| Complaint Details | `/api/complaints/{id}` |
| Complaint History | `/api/complaints/{id}/history` |
| Admin Complaints | `/api/admin/complaints` |
| Department Management | `/api/departments` |
| Dashboard Analytics | `/api/admin/dashboard/analytics` |
| Image Upload | `/api/uploads/image` |

Protected endpoints require JWT authentication.

## Security Features

- JWT-based authentication.
- Role-based authorization for Admin and Citizen.
- BCrypt password hashing.
- Protected frontend routes.
- Environment-based production configuration.
- Git exclusions for sensitive configuration files.

## Future Enhancements

- Email notifications for complaint updates.
- Real-time complaint status notifications.
- Advanced analytics and reporting.
- Improved department-level performance monitoring.

## Author

**CivicConnect – Smart Community Issue Management System**

Developed as a full-stack software engineering project using React.js, Java Spring Boot, and MySQL.

## License

This project is currently maintained as a personal portfolio project.
