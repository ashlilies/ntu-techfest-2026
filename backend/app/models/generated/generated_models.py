from typing import List

from sqlalchemy import Boolean, Column, Date, DateTime, ForeignKeyConstraint, Identity, Integer, PrimaryKeyConstraint, String, Table, Text, text
from sqlalchemy.orm import Mapped, declarative_base, mapped_column, relationship
from sqlalchemy.orm.base import Mapped

Base = declarative_base()
metadata = Base.metadata


class Role(Base):
    __tablename__ = 'role'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='role_pkey'),
        {'schema': 'auth'}
    )

    id = mapped_column(Integer, Identity(always=True, start=1, increment=1, minvalue=1, maxvalue=2147483647, cycle=False, cache=1))
    code = mapped_column(String(64), nullable=False)
    friendly_name = mapped_column(String(255), nullable=False)

    user: Mapped['User'] = relationship('User', secondary='auth.user_role', back_populates='role')


class User(Base):
    __tablename__ = 'user'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='user_pkey'),
        {'schema': 'auth'}
    )

    id = mapped_column(Integer, Identity(always=True, start=1, increment=1, minvalue=1, maxvalue=2147483647, cycle=False, cache=1))
    email = mapped_column(String(255), nullable=False)
    password_hash = mapped_column(String(1024), nullable=False)
    is_enabled = mapped_column(Boolean, nullable=False)
    full_name = mapped_column(String(1024), nullable=False)

    role: Mapped['Role'] = relationship('Role', secondary='auth.user_role', back_populates='user')
    refresh_token: Mapped[List['RefreshToken']] = relationship('RefreshToken', uselist=True, back_populates='user')


class Job(Base):
    __tablename__ = 'job'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='job_pkey'),
        {'schema': 'public'}
    )

    id = mapped_column(Integer, Identity(always=True, start=1, increment=1, minvalue=1, maxvalue=2147483647, cycle=False, cache=1))
    title = mapped_column(Text, nullable=False)
    company = mapped_column(Text, nullable=False)
    location = mapped_column(String(1024), nullable=False)
    url = mapped_column(Text, nullable=False)
    posted_at = mapped_column(Date)
    workplace_model_id = mapped_column(Integer)
    employment_type_id = mapped_column(Integer)
    salary_desc = mapped_column(Text)
    description = mapped_column(Text)


class RefreshToken(Base):
    __tablename__ = 'refresh_token'
    __table_args__ = (
        ForeignKeyConstraint(['user_id'], ['auth.user.id'], name='refresh_token_user_id_fkey'),
        PrimaryKeyConstraint('id', name='refresh_token_pkey'),
        {'schema': 'auth'}
    )

    id = mapped_column(Integer, Identity(always=True, start=1, increment=1, minvalue=1, maxvalue=2147483647, cycle=False, cache=1))
    user_id = mapped_column(Integer, nullable=False)
    token = mapped_column(Text, nullable=False)
    created_at = mapped_column(DateTime(True), nullable=False, server_default=text('now()'))
    expires_at = mapped_column(DateTime(True), nullable=False, server_default=text('now()'))

    user: Mapped['User'] = relationship('User', back_populates='refresh_token')


t_user_role = Table(
    'user_role', metadata,
    Column('user_id', Integer, nullable=False),
    Column('role_id', Integer, nullable=False),
    ForeignKeyConstraint(['role_id'], ['auth.role.id'], name='user_role_role_id_fkey'),
    ForeignKeyConstraint(['user_id'], ['auth.user.id'], name='user_role_user_id_fkey'),
    PrimaryKeyConstraint('user_id', 'role_id', name='user_role_pkey'),
    schema='auth'
)
