import uuid
from datetime import date, datetime
from pydantic import BaseModel, Field, field_validator
from typing import Optional, Literal
from src.models.leave_request import LeaveType, LeaveStatus


class LeaveRequestCreate(BaseModel):
    employeeId: str = Field(..., max_length=64)
    leaveType: LeaveType
    startDate: date
    endDate: date
    reason: Optional[str] = Field(None, max_length=500)

    @classmethod
    @field_validator("endDate")
    def validate_date_range(cls, v, values):
        start_date = values.get("startDate")
        if start_date and v < start_date:
            raise ValueError("endDate must be greater than or equal to startDate")
        if start_date and (v - start_date).days > 30:
            raise ValueError("Leave duration cannot exceed 30 days")
        return v


class LeaveRequestResponse(BaseModel):
    id: uuid.UUID
    status: LeaveStatus

    class Config:
        from_attributes = True


class LeaveRequestListItem(BaseModel):
    id: uuid.UUID
    leaveType: LeaveType
    startDate: date
    endDate: date
    status: LeaveStatus

    class Config:
        from_attributes = True


class LeaveRequestDetail(BaseModel):
    id: uuid.UUID
    employeeId: str
    leaveType: LeaveType
    startDate: date
    endDate: date
    reason: str | None
    status: LeaveStatus
    createdAt: datetime
    updatedAt: datetime

    class Config:
        from_attributes = True


class LeaveRequestStatusUpdate(BaseModel):
    id: uuid.UUID
    status: LeaveStatus

    class Config:
        from_attributes = True


class LeaveRequestDecisionIn(BaseModel):
    decision: Literal["APPROVE", "DENY"]

class LeaveRequestDecisionOut(BaseModel):
    id: uuid.UUID
    status: LeaveStatus

    class Config:
        from_attributes = True
