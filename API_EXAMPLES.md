# API Examples

This document provides complete examples of API requests and responses for the Retro-AI Backend.

## Base URL
```
http://localhost:5000
```

## Authentication

All endpoints (except `/auth/register` and `/auth/login`) require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## 1. Authentication Endpoints

### Register User

**Request:**
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjbHgxMjMiLCJlbWFpbCI6ImpvaG5AZXhhbXBsZS5jb20iLCJpYXQiOjE3MDk4NzY1NDMsImV4cCI6MTcxMDQ4MTM0M30.xyz",
    "user": {
      "id": "clx123abc456",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

### Login

**Request:**
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "clx123abc456",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

---

## 2. Sprint Endpoints

### Create Sprint

**Request:**
```http
POST /sprints
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Sprint 1 - Q1 2024",
  "startDate": "2024-01-01T00:00:00Z",
  "endDate": "2024-01-14T23:59:59Z",
  "teamId": "team-1"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "sprint-123",
    "name": "Sprint 1 - Q1 2024",
    "startDate": "2024-01-01T00:00:00.000Z",
    "endDate": "2024-01-14T23:59:59.000Z",
    "teamId": "team-1"
  }
}
```

### List All Sprints

**Request:**
```http
GET /sprints
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "sprint-123",
      "name": "Sprint 1 - Q1 2024",
      "startDate": "2024-01-01T00:00:00.000Z",
      "endDate": "2024-01-14T23:59:59.000Z",
      "teamId": "team-1"
    },
    {
      "id": "sprint-456",
      "name": "Sprint 2 - Q1 2024",
      "startDate": "2024-01-15T00:00:00.000Z",
      "endDate": "2024-01-28T23:59:59.000Z",
      "teamId": "team-1"
    }
  ]
}
```

### Get Sprint Details

**Request:**
```http
GET /sprints/sprint-123
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "sprint-123",
    "name": "Sprint 1 - Q1 2024",
    "startDate": "2024-01-01T00:00:00.000Z",
    "endDate": "2024-01-14T23:59:59.000Z",
    "teamId": "team-1",
    "team": {
      "id": "team-1",
      "name": "Development Team",
      "members": [...]
    }
  }
}
```

---

## 3. Retrospective Endpoints

### Add Retrospective Item

**Request:**
```http
POST /retro
Authorization: Bearer <token>
Content-Type: application/json

{
  "sprintId": "sprint-123",
  "type": "went-well",
  "text": "We successfully completed all planned features and delivered on time"
}
```

**Valid types:**
- `went-well`
- `to-improve`
- `action-item`

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "retro-item-789",
    "sprintId": "sprint-123",
    "type": "went-well",
    "text": "We successfully completed all planned features and delivered on time",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Get Retrospective Items for Sprint

**Request:**
```http
GET /retro/sprint-123
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "retro-item-789",
      "sprintId": "sprint-123",
      "type": "went-well",
      "text": "We successfully completed all planned features",
      "createdAt": "2024-01-15T10:30:00.000Z"
    },
    {
      "id": "retro-item-790",
      "sprintId": "sprint-123",
      "type": "to-improve",
      "text": "We need better communication during standups",
      "createdAt": "2024-01-15T10:35:00.000Z"
    },
    {
      "id": "retro-item-791",
      "sprintId": "sprint-123",
      "type": "action-item",
      "text": "Schedule weekly team sync meetings",
      "createdAt": "2024-01-15T10:40:00.000Z"
    }
  ]
}
```

---

## 4. Agent (AI Analysis) Endpoints

### Analyze Sprint

**Request:**
```http
POST /agent/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
  "sprintId": "sprint-123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "sprintId": "sprint-123",
    "insights": [
      {
        "category": "Communication",
        "summary": "Team communication patterns show positive engagement in retrospectives. Multiple team members actively participated in providing feedback.",
        "suggestion": "Consider implementing weekly sync meetings to maintain momentum and improve real-time communication."
      },
      {
        "category": "Process",
        "summary": "3 retrospective items were collected for analysis, covering both positive aspects and areas for improvement.",
        "suggestion": "Review action items from previous sprints to track progress and ensure follow-through."
      },
      {
        "category": "Teamwork",
        "summary": "The team demonstrated strong collaboration with successful completion of planned features.",
        "suggestion": "Continue fostering this collaborative environment and consider pair programming for complex tasks."
      }
    ]
  }
}
```

---

## 5. Analytics Endpoints

### Get Insights for Sprint

**Request:**
```http
GET /analytics/insights/sprint-123
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "sprintId": "sprint-123",
    "insights": [
      {
        "id": "insight-001",
        "sprintId": "sprint-123",
        "category": "Communication",
        "summary": "Team communication patterns show positive engagement...",
        "suggestion": "Consider implementing weekly sync meetings...",
        "createdAt": "2024-01-15T11:00:00.000Z"
      },
      {
        "id": "insight-002",
        "sprintId": "sprint-123",
        "category": "Process",
        "summary": "3 retrospective items were collected...",
        "suggestion": "Review action items from previous sprints...",
        "createdAt": "2024-01-15T11:00:00.000Z"
      }
    ],
    "totalInsights": 2
  }
}
```

---

## Error Responses

### Validation Error (400 Bad Request)
```json
{
  "statusCode": 400,
  "timestamp": "2024-01-15T10:00:00.000Z",
  "path": "/auth/register",
  "message": [
    "email must be an email",
    "password must be longer than or equal to 8 characters"
  ]
}
```

### Unauthorized (401 Unauthorized)
```json
{
  "statusCode": 401,
  "timestamp": "2024-01-15T10:00:00.000Z",
  "path": "/sprints",
  "message": "Unauthorized"
}
```

### Not Found (404 Not Found)
```json
{
  "statusCode": 404,
  "timestamp": "2024-01-15T10:00:00.000Z",
  "path": "/sprints/invalid-id",
  "message": "Sprint not found"
}
```

### Forbidden (403 Forbidden)
```json
{
  "statusCode": 403,
  "timestamp": "2024-01-15T10:00:00.000Z",
  "path": "/sprints/sprint-123",
  "message": "You are not authorized to view this sprint"
}
```

### Conflict (409 Conflict)
```json
{
  "statusCode": 409,
  "timestamp": "2024-01-15T10:00:00.000Z",
  "path": "/auth/register",
  "message": "User with this email already exists"
}
```

---

## Example cURL Commands

### Register
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

### Create Sprint
```bash
curl -X POST http://localhost:5000/sprints \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{
    "name": "Sprint 1",
    "startDate": "2024-01-01T00:00:00Z",
    "endDate": "2024-01-14T23:59:59Z",
    "teamId": "team-1"
  }'
```

### Add Retro Item
```bash
curl -X POST http://localhost:5000/retro \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{
    "sprintId": "sprint-123",
    "type": "went-well",
    "text": "We completed all features on time"
  }'
```

### Analyze Sprint
```bash
curl -X POST http://localhost:5000/agent/analyze \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{
    "sprintId": "sprint-123"
  }'
```
