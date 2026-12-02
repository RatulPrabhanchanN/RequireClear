from datetime import datetime
from sqlalchemy import DateTime, ForeignKey, Integer, String, Text, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .db import Base


class Requirement(Base):
    __tablename__ = "requirements"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    ref_id: Mapped[str] = mapped_column(String(32), unique=True, index=True)
    title: Mapped[str] = mapped_column(String(200))
    text: Mapped[str] = mapped_column(Text)
    module: Mapped[str] = mapped_column(String(100), default="General")
    type: Mapped[str] = mapped_column(String(40), default="functional")
    priority: Mapped[str] = mapped_column(String(20), default="medium")
    status: Mapped[str] = mapped_column(String(30), default="unreviewed")
    quality_score: Mapped[int] = mapped_column(Integer, default=0)
    author: Mapped[str] = mapped_column(String(100), default="Product Team")
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    analysis: Mapped["Analysis | None"] = relationship(back_populates="requirement", uselist=False, cascade="all, delete-orphan")


class Analysis(Base):
    __tablename__ = "analyses"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    requirement_id: Mapped[int] = mapped_column(ForeignKey("requirements.id", ondelete="CASCADE"), unique=True)
    quality_score: Mapped[int] = mapped_column(Integer)
    sub_scores: Mapped[list] = mapped_column(JSON, default=list)
    issues: Mapped[list] = mapped_column(JSON, default=list)
    improved_text: Mapped[str] = mapped_column(Text)
    rationale: Mapped[list] = mapped_column(JSON, default=list)
    requirement: Mapped[Requirement] = relationship(back_populates="analysis")


class UserStory(Base):
    __tablename__ = "user_stories"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    ref_id: Mapped[str] = mapped_column(String(32), unique=True, index=True)
    title: Mapped[str] = mapped_column(String(200))
    persona: Mapped[str] = mapped_column(String(100))
    action: Mapped[str] = mapped_column(Text)
    benefit: Mapped[str] = mapped_column(Text)
    requirement_id: Mapped[int | None] = mapped_column(ForeignKey("requirements.id", ondelete="SET NULL"))
    status: Mapped[str] = mapped_column(String(30), default="draft")
    points: Mapped[int] = mapped_column(Integer, default=3)
    acceptance_criteria: Mapped[list] = mapped_column(JSON, default=list)
