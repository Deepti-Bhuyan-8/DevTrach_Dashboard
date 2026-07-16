# DevTrach Dashboard

A full-stack **Task & Productivity Management Dashboard** built with Spring Boot, React, and MySQL. Features secure JWT authentication, real-time task CRUD with priority and status filtering, and an analytics dashboard with Chart.js visualizations — all containerized with Docker and automated via GitHub Actions CI/CD.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Option 1: Docker (Recommended)](#option-1-docker-recommended)
  - [Option 2: Manual Setup](#option-2-manual-setup)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [CI/CD](#cicd)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- **JWT Authentication** — Secure user registration and login with token-based auth
- **Task Management** — Full CRUD operations: create, read, update, and delete tasks
- **Priority & Status Filtering** — Filter tasks by priority (Low / Medium / High) and status (To Do / In Progress / Done)
- **Analytics Dashboard** — Visual charts powered by Chart.js showing task distribution and progress
- **Containerized Deployment** — Docker Compose orchestrates the backend, frontend, and database together
- **CI/CD Pipeline** — GitHub Actions automates build, test, and deployment workflows

---

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Backend     | Spring Boot 3.1.8, Spring Security, Spring Data JPA |
| Frontend    | React 18.2, Vite, Chart.js        |
| Database    | MySQL 8.0                         |
| Auth        | JWT (JSON Web Tokens)             |
| DevOps      | Docker, Docker Compose            |
| CI/CD       | GitHub Actions                    |

---

## Project Structure

```
DevTrach_Dashboard/
├── backend/                  # Spring Boot application
│   ├── src/
│   │   └── main/
│   │       ├── java/         # Controllers, Services, Repositories, Models
│   │       └── resources/
│   │           └── application.properties
│   ├── Dockerfile
│   └── pom.xml
├── frontend/                 # React + Vite application
│   ├── src/
│   │   ├── components/       # UI components
│   │   ├── pages/            # Route-level pages
│   │   └── services/         # API service calls
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## Prerequisites

- [Docker](https://www.docker.com/get-started) & Docker Compose
- OR for manual setup:
  - Java 17+
  - Maven 3.8+
  - Node.js 18+ & npm
  - MySQL 8.0

---

## Getting Started

### Option 1: Docker (Recommended)

Clone the repository and spin up all services with a single command:

```bash
git clone https://github.com/Deepti-Bhuyan-8/DevTrach_Dashboard.git
cd DevTrach_Dashboard
```

Before running, update the JWT secret in `docker-compose.yml`:

```yaml
APP_JWT_SECRET: your-secure-secret-at-least-32-characters-long
```

Then start everything:

```bash
docker-compose up --build
```

| Service  | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:5173        |
| Backend  | http://localhost:8080        |
| MySQL    | localhost:3306               |

To stop all services:

```bash
docker-compose down
```

To stop and remove volumes (wipes DB data):

```bash
docker-compose down -v
```

---

### Option 2: Manual Setup

#### 1. Database

Create a MySQL database and user:

```sql
CREATE DATABASE devtrach_db;
CREATE USER 'devtrach'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON devtrach_db.* TO 'devtrach'@'localhost';
FLUSH PRIVILEGES;
```

#### 2. Backend

```bash
cd backend
```

Update `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/devtrach_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=devtrach
spring.datasource.password=your_password
app.jwt.secret=your-secure-secret-at-least-32-characters-long
spring.jpa.hibernate.ddl-auto=update
```

Run the backend:

```bash
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`.

#### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Environment Variables

| Variable                          | Description                              | Default / Example                         |
|-----------------------------------|------------------------------------------|-------------------------------------------|
| `SPRING_DATASOURCE_URL`           | JDBC connection string for MySQL         | `jdbc:mysql://db:3306/devtrach_db`        |
| `SPRING_DATASOURCE_USERNAME`      | MySQL username                           | `devtrach`                                |
| `SPRING_DATASOURCE_PASSWORD`      | MySQL password                           | `devtrach_password`                       |
| `APP_JWT_SECRET`                  | Secret key for signing JWTs (32+ chars)  | *(set a strong value in production)*      |
| `SPRING_JPA_HIBERNATE_DDL_AUTO`   | Schema generation strategy               | `update`                                  |
| `VITE_API_URL`                    | Base URL for frontend API calls          | `http://localhost:8080/api`               |

> **Security note:** Never commit real secrets. Use environment-specific `.env` files or a secrets manager in production.

---

## API Reference

### Authentication

| Method | Endpoint             | Description              | Auth Required |
|--------|----------------------|--------------------------|---------------|
| POST   | `/api/auth/register` | Register a new user      | No            |
| POST   | `/api/auth/login`    | Login and receive a JWT  | No            |

**Register request body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Login request body:**
```json
{
  "username": "john_doe",
  "password": "securePassword123"
}
```

**Login response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "type": "Bearer"
}
```

---

### Tasks

All task endpoints require the `Authorization: Bearer <token>` header.

| Method | Endpoint           | Description                          |
|--------|--------------------|--------------------------------------|
| GET    | `/api/tasks`       | Get all tasks (supports filters)     |
| POST   | `/api/tasks`       | Create a new task                    |
| GET    | `/api/tasks/{id}`  | Get a task by ID                     |
| PUT    | `/api/tasks/{id}`  | Update a task                        |
| DELETE | `/api/tasks/{id}`  | Delete a task                        |

**Query parameters for GET `/api/tasks`:**

| Parameter  | Values                               |
|------------|--------------------------------------|
| `priority` | `LOW`, `MEDIUM`, `HIGH`              |
| `status`   | `TODO`, `IN_PROGRESS`, `DONE`        |

**Task object:**
```json
{
  "id": 1,
  "title": "Implement login page",
  "description": "Build the login UI and connect to auth API",
  "priority": "HIGH",
  "status": "IN_PROGRESS",
  "dueDate": "2024-08-01"
}
```

---

## CI/CD

This project uses **GitHub Actions** for continuous integration and delivery. The pipeline is triggered on push and pull requests to the `master` branch and typically includes:

- Building the Spring Boot backend with Maven
- Running unit and integration tests
- Building and tagging Docker images
- (Optional) Deploying to a cloud environment

The workflow files are located in `.github/workflows/`.

---

## Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.
