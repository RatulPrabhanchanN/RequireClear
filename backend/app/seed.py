from datetime import datetime
from sqlalchemy import select
from .db import Base, engine, SessionLocal
from .models import Requirement, Analysis, UserStory
from .seed_data import REQUIREMENTS, STORIES
from .services.ai import _demo_analysis


def seed():
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        if db.scalar(select(Requirement).limit(1)):
            return
        req_map = {}
        now = datetime.utcnow()
        for ref, title, text, module, typ, priority, status, score in REQUIREMENTS:
            r = Requirement(ref_id=ref, title=title, text=text, module=module, type=typ, priority=priority, status=status, quality_score=score, author="Product Team", updated_at=now)
            db.add(r); db.flush(); req_map[ref] = r
            a = _demo_analysis(text)
            db.add(Analysis(requirement_id=r.id, quality_score=a['quality_score'], sub_scores=a['sub_scores'], issues=a['issues'], improved_text=a['improved_text'], rationale=a['rationale']))
        for ref, title, persona, action, benefit, req_ref, status, points in STORIES:
            r = req_map[req_ref]
            db.add(UserStory(ref_id=ref, title=title, persona=persona, action=action, benefit=benefit, requirement_id=r.id, status=status, points=points,
                acceptance_criteria=[{"id": f"{ref}-AC1", "given": "the user is eligible", "when": "the action is completed", "then": "the system confirms the expected outcome"}]))
        db.commit()
