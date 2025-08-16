FROM python:3.13-alpine

# Install Poetry inside the container
RUN pip install --upgrade pip setuptools wheel \
    && pip install "poetry==2.1.2"

WORKDIR /app

# Copy dependency files first (better caching)
COPY backend/pyproject.toml backend/poetry.lock ./

# Install dependencies
RUN poetry install --no-interaction --no-root

# Copy app source
COPY /backend /app

# Expose app port
EXPOSE 8000

# Command to run the app (example for FastAPI + Uvicorn)
CMD ["poetry", "run", "uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]
