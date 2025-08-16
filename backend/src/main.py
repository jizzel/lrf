from fastapi import APIRouter, FastAPI
from src.api.v1 import leave_requests
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(
    title="Leave Request Backend",
    version="0.1.0",
    docs_url="/docs",
)

origins = ["http://localhost:3000",]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

v1_router = APIRouter(prefix="/api/v1")
v1_router.include_router(leave_requests.router, tags=["leave-requests"])

app.include_router(v1_router)

if __name__ == "__main__":
    import uvicorn
    print("Starting server...")
    uvicorn.run(app, host="0.0.0.0", port=8000)
