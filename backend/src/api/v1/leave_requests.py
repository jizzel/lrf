import uuid

from fastapi import APIRouter, Depends, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from src.core.auth import get_current_employee, get_current_admin
from src.db.session import get_db
from src.schemas.leave_request import LeaveRequestCreate, LeaveRequestResponse, LeaveRequestListItem, \
    LeaveRequestDetail, LeaveRequestStatusUpdate, LeaveRequestDecisionOut, LeaveRequestDecisionIn
from src.crud.leave_request import create_leave_request, get_leave_requests, get_leave_request_by_id, \
    cancel_leave_request, decide_leave_request
from typing import List, Optional

router = APIRouter()


@router.post(
    "/leave-requests",
    response_model=LeaveRequestResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_leave_request_endpoint(
    payload: LeaveRequestCreate,
    db: AsyncSession = Depends(get_db),
    # employee_id: str = Depends(get_current_employee)
):
    leave_request = await create_leave_request(db, payload)
    await db.commit()
    return leave_request

@router.get(
    "/leave-requests",
    # response_model=List[LeaveRequestListItem],
)
async def list_leave_requests_endpoint(
    employeeId: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db)
):
    requests = await get_leave_requests(db, employee_id=employeeId)

    return requests
    # return [LeaveRequestListItem.model_validate(obj) for obj in requests]


@router.get(
    "/leave-requests/{leave_id}",
    # response_model=LeaveRequestDetail
)
async def get_leave_request_endpoint(
    leave_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    return await get_leave_request_by_id(db, leave_id)


@router.patch(
    "/leave-requests/{leave_id}/cancel",
    response_model=LeaveRequestStatusUpdate
)
async def cancel_leave_request_endpoint(
    leave_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    return await cancel_leave_request(db, leave_id)


@router.patch("/leave-requests/{leave_id}/decision", response_model=LeaveRequestDecisionOut)
async def decide_leave_request_endpoint(
    leave_id: uuid.UUID,
    payload: LeaveRequestDecisionIn,
    db: AsyncSession = Depends(get_db),
    admin_id: str = Depends(get_current_admin),
):
    return await decide_leave_request(db, leave_id, payload.decision)
