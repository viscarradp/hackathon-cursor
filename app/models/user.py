from typing import Optional

from sqlalchemy import Column, String
from sqlmodel import Field, Relationship, SQLModel


class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(
        sa_column=Column(String, unique=True, index=True, nullable=False),
    )
    hashed_password: str
    full_name: Optional[str] = Field(default=None)
    is_active: bool = Field(default=True)

    projects: list["Project"] = Relationship(back_populates="user")

