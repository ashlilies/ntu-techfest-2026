from typing import List

from sqlalchemy import Boolean, Column, DateTime, ForeignKeyConstraint, Identity, Integer, PrimaryKeyConstraint, String, Text, text
from sqlalchemy.orm import Mapped, declarative_base, mapped_column, relationship
from sqlalchemy.orm.base import Mapped

Base = declarative_base()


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

    refresh_token: Mapped[List['RefreshToken']] = relationship('RefreshToken', uselist=True, back_populates='user')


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
