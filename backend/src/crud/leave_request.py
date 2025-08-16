import uuid

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import insert, select, and_, or_, update
from fastapi import HTTPException, status
from src.models.leave_request import LeaveRequest, LeaveStatus
from src.schemas.leave_request import LeaveRequestCreate
from typing import List, Optional


async def create_leave_request(db: AsyncSession, data: LeaveRequestCreate) -> LeaveRequest:
    # Overlapping approved leaves check
    overlap_stmt = select(LeaveRequest).where(
        LeaveRequest.employee_id == data.employeeId,
        LeaveRequest.status == LeaveStatus.APPROVED,
        or_(
            and_(
                data.startDate >= LeaveRequest.start_date,
                data.startDate <= LeaveRequest.end_date,
            ),
            and_(
                data.endDate >= LeaveRequest.start_date,
                data.endDate <= LeaveRequest.end_date,
            ),
            and_(
                data.startDate <= LeaveRequest.start_date,
                data.endDate >= LeaveRequest.end_date,
            )
        )
    )

    result = await db.execute(overlap_stmt)
    if result.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Overlapping approved leave exists for this employee"
        )

    # Create leave request
    stmt = (
        insert(LeaveRequest)
        .values(
            employee_id=data.employeeId,
            leave_type=data.leaveType,
            start_date=data.startDate,
            end_date=data.endDate,
            reason=data.reason,
        )
        .returning(LeaveRequest)
    )
    result = await db.execute(stmt)
    return result.scalar_one()


async def get_leave_requests(
    db: AsyncSession,
    employee_id: Optional[str] = None
) -> List[LeaveRequest]:
    stmt = select(LeaveRequest)
    if employee_id:
        stmt = stmt.where(LeaveRequest.employee_id == employee_id)

    stmt = stmt.order_by(LeaveRequest.created_at.desc())

    result = await db.execute(stmt)
    return result.scalars().all()


async def get_leave_request_by_id(db: AsyncSession, leave_id: uuid.UUID) -> LeaveRequest:
    stmt = select(LeaveRequest).where(LeaveRequest.id == leave_id)
    result = await db.execute(stmt)
    leave = result.scalar_one_or_none()

    if not leave:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Leave request not found"
        )
    return leave


async def cancel_leave_request(db: AsyncSession, leave_id: uuid.UUID) -> LeaveRequest:
    # Fetch existing leave request
    stmt = select(LeaveRequest).where(LeaveRequest.id == leave_id)
    result = await db.execute(stmt)
    leave = result.scalar_one_or_none()

    if not leave:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Leave request not found"
        )

    if leave.status != LeaveStatus.PENDING:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only pending requests can be cancelled"
        )

    # Update status
    stmt = (
        update(LeaveRequest)
        .where(LeaveRequest.id == leave_id)
        .values(status=LeaveStatus.CANCELLED)
        .returning(LeaveRequest)
    )
    result = await db.execute(stmt)
    await db.commit()
    leave = result.scalar_one()
    await db.refresh(leave)
    return leave


async def decide_leave_request(
    db: AsyncSession,
    leave_id: uuid.UUID,
    decision: str
) -> LeaveRequest:
    stmt = select(LeaveRequest).where(LeaveRequest.id == leave_id)
    result = await db.execute(stmt)
    leave = result.scalar_one_or_none()

    if not leave:
        raise HTTPException(status_code=404, detail="Leave request not found")

    if leave.status != LeaveStatus.PENDING:
        raise HTTPException(status_code=400, detail="Only pending requests can be decided")

    if decision == "APPROVE":
        # Overlap check for approved leaves
        overlap_stmt = select(LeaveRequest).where(
            and_(
                LeaveRequest.employee_id == leave.employee_id,
                LeaveRequest.status == LeaveStatus.APPROVED,
                LeaveRequest.start_date <= leave.end_date,
                LeaveRequest.end_date >= leave.start_date
            )
        )
        overlap_result = await db.execute(overlap_stmt)
        if overlap_result.first():
            raise HTTPException(status_code=400, detail="Overlapping approved leave exists")

        leave.status = LeaveStatus.APPROVED
    else:
        leave.status = LeaveStatus.DENIED

    await db.commit()
    await db.refresh(leave)
    return leave