# Employee Management System

A full-stack Employee Management System developed using Java, Spring Boot, React.js and MySQL.

This application helps organizations manage employee information through a responsive dashboard and RESTful APIs.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Java 17, Spring Boot |
| Database | MySQL 8 |
| API | REST API |
| Build Tool | Maven |
| API Testing | Postman |
| Version Control | Git and GitHub |

## Features
- Create, list, update and delete employees
- Search employees by name, email or department
- Dashboard counts for employees, active employees and departments
- Basic input validation and duplicate-email protection

## Requirements
- Java 17
- MySQL Server 8.x
- Node.js and npm
- VS Code (or another Java IDE)
- Postman (optional, for API testing)

## 1. Configure MySQL

1. Start your MySQL Server.
2. Open MySQL Workbench.
3. Create the database by running:

   CREATE DATABASE employee_management;

4. Open the backend configuration file:
   `backend/src/main/resources/application.properties`

5. Configure your database credentials using environment variables.

The application reads:
- DB_USERNAME: MySQL username (defaults to root)
- DB_PASSWORD: Your local MySQL password

For Windows PowerShell, set the password in the backend terminal:

    $env:DB_PASSWORD="your_mysql_password"

Do not upload your actual database password to GitHub.

The database `employee_management` is created automatically by the JDBC URL if the MySQL user has permission. You can also run `database/employee_management.sql` in MySQL Workbench.

## 2. Run the backend
Open a terminal in the `backend` folder.

On Windows, if the Maven Wrapper is present:
```powershell
.\mvnw.cmd spring-boot:run
```
If the wrapper files are not present, install Maven and run:
```powershell
mvn spring-boot:run
```
The API runs at `http://localhost:8080`.

## 3. Test the API
- `GET http://localhost:8080/api/employees`
- `GET http://localhost:8080/api/employees?search=priya`
- `GET http://localhost:8080/api/employees/1`
- `POST http://localhost:8080/api/employees`
- `PUT http://localhost:8080/api/employees/1`
- `DELETE http://localhost:8080/api/employees/1`

Example JSON for POST/PUT:
```json
{
  "name": "Priya Kumar",
  "email": "priya@example.com",
  "phone": "9876543210",
  "department": "Engineering",
  "designation": "Software Engineer",
  "salary": 35000,
  "status": "Active"
}
```

## 4. Run the frontend
Open a second terminal in the `frontend` folder:
```powershell
npm install
npm run dev
```
Open the local URL printed by Vite, usually `http://localhost:5173`.

Keep the backend and MySQL running while using the frontend.

## Project structure
- `backend/` - Spring Boot REST API and persistence layer
- `frontend/` - React user interface
- `database/` - SQL setup helper

## Important learning note
This starter project is a monolithic Spring Boot application using controller, service, repository and entity layers. It does not implement microservices or authentication. Add those only after understanding and testing the CRUD flow.

## Author

Vimal

GitHub: https://github.com/vimal1829
