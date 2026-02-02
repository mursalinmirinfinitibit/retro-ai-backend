# Retro-AI Backend

A production-grade backend system built with Nest.js, TypeScript, MySQL, and Prisma ORM for managing sprint retrospectives and generating AI-powered insights.

## 🚀 Features

- **Authentication**: JWT-based authentication with password hashing
- **Sprint Management**: Create and manage sprints for teams
- **Retrospective Items**: Add and retrieve retrospective feedback
- **AI Insights**: Generate AI-powered insights using Graphbit API
- **Analytics**: Fetch and analyze sprint insights
- **Team Management**: Multi-team support with role-based access

## 📋 Prerequisites

- Node.js (v18 or higher)
- MySQL database
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd retro-ai-backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
NODE_ENV=development
PORT=5000
DATABASE_URL=mysql://user:password@localhost:3306/retro_ai
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters-long
JWT_EXPIRES_IN=7d
GRAPHBIT_API_KEY=your-graphbit-api-key (optional)
GRAPHBIT_API_URL=https://api.graphbit.ai (optional)
```

4. Set up the database:
```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed the database (optional)
npm run prisma:seed
```

## 🏃 Running the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The application will be available at `http://localhost:5000`

## 📁 Project Structure

```
src/
 ├── app.module.ts          # Root module
 ├── main.ts                # Application entry point
 ├── config/                # Configuration files
 │    ├── app.config.ts
 │    ├── db.config.ts
 │    ├── graphbit.config.ts
 │    └── env.validation.ts
 ├── common/                # Shared utilities
 │    ├── filters/          # Exception filters
 │    ├── guards/           # Auth guards
 │    ├── interceptors/     # Response interceptors
 │    ├── decorators/       # Custom decorators
 │    └── utils/            # Utility functions
 ├── database/
 │    ├── prisma.service.ts # Prisma service
 │    └── seed/             # Database seed scripts
 ├── modules/               # Feature modules
 │    ├── auth/             # Authentication module
 │    ├── sprint/           # Sprint management
 │    ├── retro/            # Retrospective items
 │    ├── agent/            # AI agent integration
 │    └── analytics/        # Analytics and insights
 └── shared/                # Shared types and constants
```

## 🔌 API Endpoints

### Authentication

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "clx123...",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:** Same as register

### Sprints

#### Create Sprint
```http
POST /sprints
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Sprint 1",
  "startDate": "2024-01-01T00:00:00Z",
  "endDate": "2024-01-14T23:59:59Z",
  "teamId": "team-1"
}
```

#### List Sprints
```http
GET /sprints
Authorization: Bearer <token>
```

#### Get Sprint Details
```http
GET /sprints/:id
Authorization: Bearer <token>
```

### Retrospective Items

#### Add Retro Item
```http
POST /retro
Authorization: Bearer <token>
Content-Type: application/json

{
  "sprintId": "sprint-1",
  "type": "went-well",
  "text": "We completed all planned features"
}
```

**Retro Item Types:**
- `went-well`
- `to-improve`
- `action-item`

#### Get Retro Items for Sprint
```http
GET /retro/:sprintId
Authorization: Bearer <token>
```

### Agent (AI Analysis)

#### Analyze Sprint
```http
POST /agent/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
  "sprintId": "sprint-1"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "sprintId": "sprint-1",
    "insights": [
      {
        "category": "Communication",
        "summary": "Team communication patterns show positive engagement...",
        "suggestion": "Consider implementing weekly sync meetings..."
      }
    ]
  }
}
```

### Analytics

#### Get Insights
```http
GET /analytics/insights/:sprintId
Authorization: Bearer <token>
```

## 🔒 Authentication

All endpoints except `/auth/register` and `/auth/login` require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## 🗄️ Database Schema

The application uses the following main models:

- **User**: User accounts with authentication
- **Team**: Teams that users belong to
- **TeamMember**: Junction table for team membership
- **Sprint**: Sprint periods for teams
- **RetroItem**: Retrospective feedback items
- **Insight**: AI-generated insights for sprints

See `prisma/schema.prisma` for the complete schema.

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📝 Scripts

- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start:prod` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed the database

## 🏗️ Architecture

The application follows Domain-Driven Design (DDD) and Modular patterns:

- **Modules**: Each feature is a self-contained module
- **Services**: Business logic is in services
- **Controllers**: Handle HTTP requests/responses
- **DTOs**: Data Transfer Objects for validation
- **Guards**: Protect routes with JWT authentication
- **Interceptors**: Transform responses consistently
- **Filters**: Handle exceptions globally

## 🔧 Configuration

Configuration is managed through:

- Environment variables (`.env`)
- Joi validation (`src/config/env.validation.ts`)
- ConfigModule with separate config files

## 📦 Dependencies

### Core
- `@nestjs/common`, `@nestjs/core` - Nest.js framework
- `@nestjs/config` - Configuration management
- `@nestjs/jwt`, `@nestjs/passport` - Authentication
- `@prisma/client` - Prisma ORM
- `bcrypt` - Password hashing
- `class-validator`, `class-transformer` - DTO validation

### Development
- `prisma` - Prisma CLI
- `typescript` - TypeScript compiler
- `ts-node` - TypeScript execution

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the UNLICENSED license.
