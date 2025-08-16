from fastapi import Header, HTTPException, status

async def get_current_employee(x_employee_id: str = Header(...)):
    if not x_employee_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing X-Employee-ID header"
        )
    return x_employee_id

async def get_current_admin(
    # x_employee_id: str = Header(...),
    x_admin: str = Header(None)
):
    # if not x_employee_id:
    #     raise HTTPException(
    #         status_code=status.HTTP_401_UNAUTHORIZED,
    #         detail="Missing X-Employee-ID header"
    #     )
    if x_admin != "true":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin privileges required"
        )
    # return x_employee_id
