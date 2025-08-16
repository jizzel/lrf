from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from src.core.config import settings

# Create the async SQLAlchemy engine
engine = create_async_engine(
    str(settings.DATABASE_URL),
    echo=(settings.ENV == "dev"),  # SQL echo only in dev
    future=True,
)

# Session factory
AsyncSessionLocal = async_sessionmaker(
    engine,
    expire_on_commit=False,
    class_=AsyncSession,
)

# Dependency for FastAPI
async def get_db() -> AsyncSession:
    async with AsyncSessionLocal() as session:
        yield session
