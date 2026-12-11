# Employee Management System

A beginner-friendly Java Full Stack CRUD application built with Spring Boot, React and MySQL.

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
Start your MySQL Server. Open `backend/src/main/resources/application.properties` and replace `CHANGE_ME` with your local MySQL root password. Do not commit real passwords to GitHub.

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
