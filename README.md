# Leave Request System

A full-stack application for managing employee leave requests, consisting of a FastAPI backend, Next.js frontend, and PostgreSQL database.

## Project Overview

The Leave Request System allows employees to:
- Create leave requests
- View their leave request history
- Cancel pending leave requests

Administrators can:
- View all leave requests
- Approve or reject pending leave requests

## Technologies Used

### Backend
- FastAPI (Python 3.13+)
- PostgreSQL 16
- SQLAlchemy ORM
- Alembic for migrations
- Poetry for dependency management

### Frontend
- Next.js (App Router)
- Material UI
- TanStack Query
- React Hook Form
- TypeScript

### Infrastructure
- Docker & Docker Compose

## Setup Instructions

### Prerequisites
- Docker and Docker Compose
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lrf
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Start the application using Docker Compose:
```bash
docker compose up --build
```

This will:
- Build and start the backend service on port 8000 (or as specified in .env)
- Build and start the frontend service on port 3000 (or as specified in .env)
- Start a PostgreSQL database

## Accessing the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

## Usage Instructions

1. Open the frontend application in your browser
2. In the top app bar, enter an Employee ID to load and create requests tied to that user
3. Use the "New Request" button to create a leave request
4. Toggle "Admin" in the app bar to enable approve/deny actions on pending requests

## Project Structure

```
leaverequest/
├── backend/                # FastAPI backend service
│   ├── alembic/            # Database migrations
│   ├── src/                # Source code
│   │   ├── api/            # API endpoints
│   │   ├── core/           # Core functionality
│   │   ├── crud/           # Database operations
│   │   ├── db/             # Database configuration
│   │   ├── models/         # Database models
│   │   └── schemas/        # Pydantic schemas
│   └── tests/              # Backend tests
├── frontend/               # Next.js frontend
│   ├── app/                # Next.js app router pages
│   ├── components/         # React components
│   ├── lib/                # Utility functions
│   └── public/             # Static assets
└── docker-compose.yaml     # Docker Compose configuration
```

## Development

### Backend Development

See [backend/README.md](backend/README.md) for detailed instructions on:
- Setting up a local development environment
- Running migrations
- Testing

### Frontend Development

See [frontend/README.md](frontend/README.md) for detailed instructions on:
- Setting up a local development environment
- Running in development mode
- Building for production
