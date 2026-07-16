Architecture & System Design

## System Overview

```
┌────────────────────────────────────────────────────────────────────────────────┐
│                      User Browser                            │
│                   (React Frontend)                           │
└────────────────────────────────────┬────────────────────────────────────────────┘
                         │
                         │ HTTP/HTTPS
                         │
        ┌─────────────────┴──────────────────────────────────┐
        │                                 │
   ┌────┴──────────────────┐            ┌──────────────────────┐
   │   Nginx               │            │  Vite Server         │
   │ (Reverse              │            │  (Dev Mode)          │
   │  Proxy)               │            └──────────────────────┘
   └────┬──────────────────┘
        │
   ┌────┴──────────────────────────────────────────────────────┐
   │  Spring Boot Backend API               │
   │  (Port 8080)                           │
   │  ┌─────────────────────────────────────────────────┐  │
   │  │ REST Controllers               │  │
   │  │ - AuthController               │  │
   │  │ - TaskController               │  │
   │  └──────────────���──────┬──────────────────────────┘  │
   │               │                      │
   │  ┌─────────────────────┴──────────────────────────┐  │
   │  │ Security Layer               │  │
   │  │ - JWT Filter                 │  │
   │  │ - CORS Configuration         │  │
   │  │ - Password Encoding          │  │
   │  └─────────────────────┬──────────────────────────┘  │
   │               │                      │
   │  ┌─────────────────────┴──────────────────────────┐  │
   │  │ Business Logic               │  │
   │  │ - UserService                │  │
   │  │ - TaskService                │  │
   │  └─────────────────────┬──────────────────────────┘  │
   │               │                      │
   │  ┌─────────────────────┴──────────────────────────┐  │
   │  │ Data Access Layer            │  │
   │  │ - UserRepository             │  │
   │  │ - TaskRepository             │  │
   │  └─────────────────────┬──────────────────────────┘  │
   └────────────────────────┼──────────────────────────────┘
                   │
           ┌───────┴────────┐
           │     MySQL      │
           │    Database    │
           │   (Port 3306)  │
           └────────────────┘
```

## Architecture Layers

### 1. Presentation Layer (Frontend)

**Technology**: React 18.2, Vite, Axios

**Key Components**:
- `LoginPage` - User authentication
- `RegisterPage` - New user registration
- `DashboardPage` - Main task interface
- `TaskForm` - Task creation/editing
- `TaskList` - Task display grid
- `TaskCard` - Individual task component
- `Analytics` - Statistics and charts
- `Navigation` - Top navigation bar

### 2. API/Controller Layer (Backend)

**Technology**: Spring Boot 3.1.8, Spring Web

**Controllers**:
- `AuthController` - /api/auth/* endpoints
- `TaskController` - /api/tasks/* endpoints

### 3. Security Layer

**Technology**: Spring Security, JWT

**Components**:
- `SecurityConfig` - Global security configuration
- `JwtTokenProvider` - Token generation/validation
- `JwtAuthenticationFilter` - Request filtering

**Features**:
- JWT token-based authentication
- CORS handling
- CSRF protection
- Password encoding (BCrypt)

### 4. Business Logic Layer

**Services**:
- `UserService` - User operations
- `TaskService` - Task operations

### 5. Data Access Layer

**Repositories**:
- `UserRepository` - User persistence
- `TaskRepository` - Task persistence

### 6. Database Layer

**Technology**: MySQL 8.0

**Tables**:
- `users` - User accounts and credentials
- `tasks` - Task data and metadata

## Data Models

### User Entity

```java
public class User {
    Long id;                  // Primary key
    String username;          // Unique username
    String password;          // BCrypt hashed
    LocalDateTime createdAt;  // Registration time
    LocalDateTime updatedAt;  // Last update time
    List<Task> tasks;         // Associated tasks (1:N)
}
```

### Task Entity

```java
public class Task {
    Long id;                  // Primary key
    String title;             // Task title
    String description;       // Task description
    String status;            // TODO, IN_PROGRESS, COMPLETED
    String priority;          // LOW, MEDIUM, HIGH
    User user;                // Task owner (foreign key)
    LocalDateTime createdAt;  // Creation time
    LocalDateTime updatedAt;  // Last update time
}
```

## API Design

### Authentication Flow

```
1. User enters credentials
   ↓
2. POST /api/auth/register or /api/auth/login
   ↓
3. Backend validates and generates JWT token
   ↓
4. Frontend stores token in localStorage
   ↓
5. All subsequent requests include: Authorization: Bearer {token}
   ↓
6. JwtAuthenticationFilter validates token
   ↓
7. Request proceeds if valid, returns 401 if invalid
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/validate` - Validate JWT token

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get task by ID
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `GET /api/tasks/status/{status}` - Get tasks by status

## Deployment Architecture

### Development

```
Local Machine
├── Backend (Spring Boot)
├── Frontend (React/Vite)
└── MySQL (Local)
```

### Production (Docker)

```
Docker Host
├── MySQL Container
├── Backend Container
├── Frontend Container (Vite dev server or Nginx)
└── Nginx Container (Reverse Proxy)
```

## Technology Stack Summary

### Backend
- Java 17
- Spring Boot 3.1.8
- Spring Security
- Spring Data JPA
- MySQL 8.0
- Maven

### Frontend
- React 18.2
- Vite 5.0
- Axios 1.4
- Chart.js 4.4
- React Router 6.12

### DevOps
- Docker
- Docker Compose
- GitHub Actions
- Linux/Ubuntu

## Key Design Patterns

1. **MVC Pattern** - Model-View-Controller in both backend and frontend
2. **Layered Architecture** - Separation of concerns
3. **Repository Pattern** - Data access abstraction
4. **Service Pattern** - Business logic encapsulation
5. **JWT Authentication** - Stateless security
6. **Component-based** - React component reusability
7. **Responsive Design** - CSS Grid and Flexbox

## Security Architecture

```
Request Flow:
1. HTTP Request
   ↓
2. Nginx (SSL termination)
   ↓
3. CORS Filter
   ↓
4. JWT Authentication Filter
   - Extract token from Authorization header
   - Validate token signature
   - Validate token expiration
   - Extract user information
   ↓
5. Spring Security Context (User set)
   ↓
6. Controller Method
   ↓
7. Business Logic (with user context)
   ↓
8. Database Query (user-scoped)
   ↓
9. Response (JSON)
```

## Scalability Considerations

### Current Architecture
- Single backend instance
- Single database instance
- Suitable for small to medium workloads

### Future Enhancements
- Load balancer for multiple backend instances
- Database replication and clustering
- Redis caching layer
- Message queue for async operations
- Microservices separation
- API Gateway

## Performance Optimization

### Frontend
- Code splitting with Vite
- Lazy loading of components
- Minification and compression
- CDN delivery of static assets

### Backend
- Database indexing
- Query optimization
- Connection pooling (HikariCP)
- Caching strategies

### Infrastructure
- Gzip compression
- HTTP/2 protocol
- Browser caching headers

## Testing Strategy

### Unit Tests
- Service layer tests
- Utility function tests
- Component tests

### Integration Tests
- Controller tests
- Repository tests
- API endpoint tests

### End-to-End Tests
- User workflows
- Complete feature scenarios
- Cross-browser testing

---

For more details, see the main [README.md](./README.md)
