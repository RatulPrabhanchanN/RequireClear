from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from ..db import get_db
from ..models import UserStory, Requirement

router = APIRouter(prefix="/api", tags=["stories"])

@router.get("/stories")
def list_stories(db: Session = Depends(get_db)):
    rows = db.scalars(select(UserStory).order_by(UserStory.ref_id)).all()
    reqs = {r.id:r.ref_id for r in db.scalars(select(Requirement)).all()}
    return [{"id": r.id, "ref_id": r.ref_id, "title": r.title, "persona": r.persona, "action": r.action, "benefit": r.benefit, "requirement_id": r.requirement_id, "requirement_ref_id": reqs.get(r.requirement_id), "status": r.status, "points": r.points, "acceptance_criteria": r.acceptance_criteria} for r in rows]

@router.get("/stories/{story_id}")
def get_story(story_id: int, db: Session = Depends(get_db)):
    r = db.get(UserStory, story_id)
    if not r: raise HTTPException(404, "User story not found")
    return {"id": r.id, "ref_id": r.ref_id, "title": r.title, "persona": r.persona, "action": r.action, "benefit": r.benefit, "requirement_id": r.requirement_id, "status": r.status, "points": r.points, "acceptance_criteria": r.acceptance_criteria}
