import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv(Path(__file__).with_name(".env"))


def get_engine():
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        raise RuntimeError("Set DATABASE_URL in backend/.env before testing PostgreSQL.")
    return create_engine(database_url)


if __name__ == "__main__":
    with get_engine().connect() as connection:
        result = connection.execute(text("SELECT version()"))
        print(result.scalar())
