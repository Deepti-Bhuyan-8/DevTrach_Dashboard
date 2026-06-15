# DevTrach Dashboard

Full-stack Task & Productivity Dashboard (Spring Boot + React + MySQL + JWT).

Quick start (backend):

1. Configure MySQL and update `backend/src/main/resources/application.properties` with DB credentials and `app.jwt.secret`.
2. From project root run:

```powershell
cd "F:\DevTrach Dashboard\backend"
mvn spring-boot:run
```

Frontend (coming soon in `frontend/`):

```powershell
cd "F:\DevTrach Dashboard\frontend"
npm install
npm run dev
```

This repository contains a minimal backend with JWT authentication and task CRUD endpoints. Use Postman to test endpoints under `/api/auth` and `/api/tasks`.

