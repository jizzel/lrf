import pytest
from datetime import date, timedelta
from fastapi.testclient import TestClient
from unittest.mock import AsyncMock, MagicMock, patch
import uuid

from src.main import app
from src.models.leave_request import LeaveType, LeaveStatus
from src.schemas.leave_request import LeaveRequestCreate

# Create a test client
client = TestClient(app)

# Mock UUID for consistent testing
MOCK_UUID = uuid.UUID("12345678-1234-5678-1234-567812345678")

@pytest.fixture
def mock_db_session():
    """Fixture to mock the database session."""
    mock_session = AsyncMock()
    # Mock the commit method
    mock_session.commit = AsyncMock()
    return mock_session

@pytest.fixture
def mock_create_leave_request():
    """Fixture to mock the create_leave_request function."""
    with patch("src.crud.leave_request.create_leave_request") as mock:
        # Set up the mock to return a leave request with the mock UUID
        mock_leave_request = MagicMock()
        mock_leave_request.id = MOCK_UUID
        mock_leave_request.status = LeaveStatus.PENDING

        # Configure the mock to return the mock leave request
        mock.return_value = mock_leave_request
        yield mock

@pytest.mark.asyncio
async def test_create_leave_request_endpoint(mock_db_session, mock_create_leave_request):
    """Test the POST /api/v1/leave-requests endpoint."""
    # Prepare test data
    test_data = {
        "employeeId": "emp123",
        "leaveType": LeaveType.ANNUAL.value,
        "startDate": str(date.today()),
        "endDate": str(date.today() + timedelta(days=5)),
        "reason": "Vacation"
    }

    # Mock the get_db dependency
    from src.db.session import get_db
    app.dependency_overrides = {
        get_db: lambda: mock_db_session
    }

    # Make the request
    response = client.post("/api/v1/leave-requests", json=test_data)

    # Verify the response
    assert response.status_code == 201
    assert response.json() == {
        "id": str(MOCK_UUID),
        "status": LeaveStatus.PENDING.value
    }

    # Verify the create_leave_request function was called with the correct arguments
    mock_create_leave_request.assert_called_once()
    call_args = mock_create_leave_request.call_args[0]
    assert call_args[0] == mock_db_session

    # Verify the payload passed to create_leave_request
    payload = call_args[1]
    assert isinstance(payload, LeaveRequestCreate)
    assert payload.employeeId == test_data["employeeId"]
    assert payload.leaveType == test_data["leaveType"]
    assert str(payload.startDate) == test_data["startDate"]
    assert str(payload.endDate) == test_data["endDate"]
    assert payload.reason == test_data["reason"]

    # Verify commit was called
    mock_db_session.commit.assert_called_once()

    # Clean up
    app.dependency_overrides = {}

@pytest.mark.asyncio
async def test_create_leave_request_endpoint_validation_error():
    """Test validation error when end date is before start date."""
    # Prepare test data with invalid date range
    test_data = {
        "employeeId": "emp123",
        "leaveType": LeaveType.ANNUAL.value,
        "startDate": str(date.today() + timedelta(days=5)),  # Start date is after end date
        "endDate": str(date.today()),
        "reason": "Vacation"
    }

    # Make the request
    response = client.post("/api/v1/leave-requests", json=test_data)

    # Verify the response
    assert response.status_code == 422  # Unprocessable Entity
    assert "endDate must be greater than or equal to startDate" in str(response.json())

@pytest.mark.asyncio
async def test_create_leave_request_endpoint_overlapping_leave(mock_db_session):
    """Test error handling when there's an overlapping approved leave."""
    # Prepare test data
    test_data = {
        "employeeId": "emp123",
        "leaveType": LeaveType.ANNUAL.value,
        "startDate": str(date.today()),
        "endDate": str(date.today() + timedelta(days=5)),
        "reason": "Vacation"
    }

    # Mock the create_leave_request function to raise an HTTPException for overlapping leave
    from fastapi import HTTPException
    from src.db.session import get_db

    with patch("src.crud.leave_request.create_leave_request") as mock:
        # Configure the mock to raise an HTTPException
        mock.side_effect = HTTPException(
            status_code=400,
            detail="Overlapping approved leave exists for this employee"
        )

        # Mock the get_db dependency
        app.dependency_overrides = {
            get_db: lambda: mock_db_session
        }

        # Make the request
        response = client.post("/api/v1/leave-requests", json=test_data)

        # Verify the response
        assert response.status_code == 400
        assert response.json() == {
            "detail": "Overlapping approved leave exists for this employee"
        }

        # Verify the create_leave_request function was called
        mock.assert_called_once()

        # Clean up
        app.dependency_overrides = {}
