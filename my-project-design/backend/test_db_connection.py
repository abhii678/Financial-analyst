import asyncio
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from sqlalchemy import select
from app.core.config import get_settings
from app.models.user import User

settings = get_settings()

async def test_db():
    print(f"Connecting to {settings.database_url}")
    engine = create_async_engine(settings.database_url)
    async_session = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

    async with async_session() as session:
        try:
            print("Session created")
            # Try to select users
            result = await session.execute(select(User))
            users = result.scalars().all()
            print(f"Users found: {len(users)}")
            
            # Try to add a test user
            new_user = User(
                email="test_db_user@example.com",
                hashed_password="hashedpassword",
                full_name="Test DB User"
            )
            session.add(new_user)
            await session.commit()
            print("User added successfully")
            
        except Exception as e:
            print(f"Error: {e}")
        finally:
            await session.close()
    
    await engine.dispose()

if __name__ == "__main__":
    asyncio.run(test_db())
