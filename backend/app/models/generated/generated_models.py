from typing import List, Optional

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
    application: Mapped[List['Application']] = relationship('Application', uselist=True, back_populates='user')
    user_job_scoring: Mapped[List['UserJobScoring']] = relationship('UserJobScoring', uselist=True, back_populates='user')
    job_requirement_user: Mapped[List['JobRequirementUser']] = relationship('JobRequirementUser', uselist=True, back_populates='user')


class EmploymentType(Base):
    __tablename__ = 'employment_type'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='employment_type_pkey'),
        {'schema': 'public'}
    )

    id = mapped_column(Integer, Identity(always=True, start=1, increment=1, minvalue=1, maxvalue=2147483647, cycle=False, cache=1))
    name = mapped_column(Text, nullable=False)

    job: Mapped[List['Job']] = relationship('Job', uselist=True, back_populates='employment_type')


class WorkplaceModel(Base):
    __tablename__ = 'workplace_model'
    __table_args__ = (
        PrimaryKeyConstraint('id', name='workplace_model_pkey'),
        {'schema': 'public'}
    )

    id = mapped_column(Integer, Identity(always=True, start=1, increment=1, minvalue=1, maxvalue=2147483647, cycle=False, cache=1))
    name = mapped_column(Text, nullable=False)

    job: Mapped[List['Job']] = relationship('Job', uselist=True, back_populates='workplace_model')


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


class Job(Base):
    __tablename__ = 'job'
    __table_args__ = (
        ForeignKeyConstraint(['employment_type_id'], ['public.employment_type.id'], name='job_employment_type_id_fkey'),
        ForeignKeyConstraint(['workplace_model_id'], ['public.workplace_model.id'], name='job_workplace_model_id_fkey'),
        PrimaryKeyConstraint('id', name='job_pkey'),
        {'schema': 'public'}
    )

    id = mapped_column(Integer, Identity(always=True, start=1, increment=1, minvalue=1, maxvalue=2147483647, cycle=False, cache=1))
    title = mapped_column(Text, nullable=False)
    company = mapped_column(Text, nullable=False)
    location = mapped_column(String(1024), nullable=False)
    description = mapped_column(Text, nullable=False)
    url = mapped_column(Text, nullable=False)
    salary_lower = mapped_column(Integer, nullable=False)
    salary_upper = mapped_column(Integer, nullable=False)
    posted_at = mapped_column(Date)
    workplace_model_id = mapped_column(Integer)
    employment_type_id = mapped_column(Integer)
    salary_desc = mapped_column(Text)
    ext_job_id = mapped_column(Text)
    job_level = mapped_column(Text)
    experience_years = mapped_column(Integer)
    category = mapped_column(Text)
    application_count = mapped_column(Integer)
    closing_date = mapped_column(Date)

    employment_type: Mapped[Optional['EmploymentType']] = relationship('EmploymentType', back_populates='job')
    workplace_model: Mapped[Optional['WorkplaceModel']] = relationship('WorkplaceModel', back_populates='job')
    application: Mapped[List['Application']] = relationship('Application', uselist=True, back_populates='job')
    job_requirements: Mapped[List['JobRequirements']] = relationship('JobRequirements', uselist=True, back_populates='job')
    user_job_scoring: Mapped[List['UserJobScoring']] = relationship('UserJobScoring', uselist=True, back_populates='job')


class Application(Base):
    __tablename__ = 'application'
    __table_args__ = (
        ForeignKeyConstraint(['job_id'], ['public.job.id'], name='application_job_id_fkey'),
        ForeignKeyConstraint(['user_id'], ['auth.user.id'], name='application_user_id_fkey'),
        PrimaryKeyConstraint('user_id', 'job_id', name='application_pkey'),
        {'schema': 'public'}
    )

    user_id = mapped_column(Integer, nullable=False)
    job_id = mapped_column(Integer, nullable=False)
    timestamp = mapped_column(DateTime(True), nullable=False)
    status = mapped_column(Boolean)
    interview_dt = mapped_column(DateTime(True))

    job: Mapped['Job'] = relationship('Job', back_populates='application')
    user: Mapped['User'] = relationship('User', back_populates='application')


class JobRequirements(Base):
    __tablename__ = 'job_requirements'
    __table_args__ = (
        ForeignKeyConstraint(['job_id'], ['public.job.id'], name='job_requirements_job_id_fkey'),
        PrimaryKeyConstraint('id', name='job_requirements_pkey'),
        {'schema': 'public'}
    )

    id = mapped_column(Integer, Identity(always=True, start=1, increment=1, minvalue=1, maxvalue=2147483647, cycle=False, cache=1))
    job_id = mapped_column(Integer, nullable=False)
    description = mapped_column(Text, nullable=False)
    timestamp = mapped_column(DateTime(True), nullable=False, server_default=text('now()'))

    job: Mapped['Job'] = relationship('Job', back_populates='job_requirements')
    job_requirement_user: Mapped[List['JobRequirementUser']] = relationship('JobRequirementUser', uselist=True, back_populates='job_requirement')


class UserJobScoring(Base):
    __tablename__ = 'user_job_scoring'
    __table_args__ = (
        ForeignKeyConstraint(['job_id'], ['public.job.id'], name='user_job_scoring_job_id_fkey'),
        ForeignKeyConstraint(['user_id'], ['auth.user.id'], name='user_job_scoring_user_id_fkey'),
        PrimaryKeyConstraint('user_id', 'job_id', name='user_job_scoring_pkey'),
        {'schema': 'public'}
    )

    user_id = mapped_column(Integer, nullable=False)
    job_id = mapped_column(Integer, nullable=False)
    match_score = mapped_column(Integer, nullable=False)
    hire_score = mapped_column(Integer, nullable=False)
    interest_score = mapped_column(Integer, nullable=False)
    timestamp = mapped_column(DateTime(True), nullable=False)

    job: Mapped['Job'] = relationship('Job', back_populates='user_job_scoring')
    user: Mapped['User'] = relationship('User', back_populates='user_job_scoring')


class JobRequirementUser(Base):
    __tablename__ = 'job_requirement_user'
    __table_args__ = (
        ForeignKeyConstraint(['job_requirement_id'], ['public.job_requirements.id'], name='job_requirement_user_job_requirement_id_fkey'),
        ForeignKeyConstraint(['user_id'], ['auth.user.id'], name='job_requirement_user_user_id_fkey'),
        PrimaryKeyConstraint('job_requirement_id', 'user_id', name='job_requirement_user_pkey'),
        {'schema': 'public'}
    )

    job_requirement_id = mapped_column(Integer, Identity(always=True, start=1, increment=1, minvalue=1, maxvalue=2147483647, cycle=False, cache=1), nullable=False)
    is_meet_requirement = mapped_column(Boolean, nullable=False)
    timestamp = mapped_column(DateTime(True), nullable=False)
    user_id = mapped_column(Integer, nullable=False)

    job_requirement: Mapped['JobRequirements'] = relationship('JobRequirements', back_populates='job_requirement_user')
    user: Mapped['User'] = relationship('User', back_populates='job_requirement_user')
