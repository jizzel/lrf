# Leave Request API

A FastAPI-based backend service for managing employee leave requests.

## Prerequisites

- Python 3.13+
- PostgreSQL 16
- Docker and Docker Compose (optional, for running the database)

## Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd backend
```

### 2. Set up environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

### 3. Set up the database

Using Docker:

```bash
docker-compose up -d
```

This will start a PostgreSQL database with the following credentials:
- Username: leave_user
- Password: leave_pass
- Database: leave_db
- Port: 5432

### 4. Install dependencies

Using Poetry:

```bash
poetry install
```

### 5. Run database migrations

```bash
poetry run alembic upgrade head
```

## Running the application

Start the development server:

```bash
poetry run python -m src.main
```

The API will be available at http://localhost:8000

API documentation is available at:
- Swagger UI: http://localhost:8000/docs

## API Endpoints

- `POST /api/v1/leave-requests` - Create a new leave request
- `GET /api/v1/leave-requests` - List all leave requests (can filter by employee ID)
- `GET /api/v1/leave-requests/{leave_id}` - Get details of a specific leave request
- `PATCH /api/v1/leave-requests/{leave_id}/cancel` - Cancel a leave request
- `PATCH /api/v1/leave-requests/{leave_id}/decision` - Approve or reject a leave request (admin only)

## Testing

Run the tests with:

```bash
poetry run pytest
```