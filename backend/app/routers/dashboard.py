from collections import Counter,defaultdict
from fastapi import APIRouter, Depends
from sqlalchemy import select, func
from sqlalchemy.orm import Session
from ..db import get_db
from ..models import Requirement, UserStory, Analysis

router=APIRouter(prefix='/api', tags=['analytics'])

@router.get('/analytics/summary')
def summary(db:Session=Depends(get_db)):
    rows=db.scalars(select(Requirement).order_by(Requirement.updated_at)).all()
    scores=[r.quality_score for r in rows if r.quality_score is not None]
    flagged=sum(r.status=='flagged' or (r.quality_score or 0)<50 for r in rows)
    functional=sum(r.type=='functional' for r in rows); nonfunctional=sum(r.type=='non-functional' for r in rows)
    stories=db.scalar(select(func.count(UserStory.id))) or 0
    covered=len({s.requirement_id for s in db.scalars(select(UserStory)).all() if s.requirement_id})
    analyses=db.scalars(select(Analysis)).all()
    sev=Counter(); cats=Counter()
    for a in analyses:
        for issue in (a.issues or []):
            sev[str(issue.get('severity','warning')).lower()]+=1; cats[str(issue.get('category','Other'))]+=1
    distribution=[{'label':'Excellent','value':sum(s>=85 for s in scores)},{'label':'Good','value':sum(70<=s<85 for s in scores)},{'label':'Review','value':sum(50<=s<70 for s in scores)},{'label':'Critical','value':sum(s<50 for s in scores)}]
    # Keep a stable, useful review-cycle series from actual requirement scores.
    trend=[]
    buckets=defaultdict(list)
    for r in rows:
        if r.quality_score is not None:
            dt=r.updated_at.strftime('%b W%W') if r.updated_at else 'Current'
            buckets[dt].append(r.quality_score)
    for label,vals in list(buckets.items())[-8:]: trend.append({'label':label,'value':round(sum(vals)/len(vals))})
    if len(trend)<2: trend=[{'label':'Baseline','value':round(sum(scores)/len(scores)) if scores else 0},{'label':'Current','value':round(sum(scores)/len(scores)) if scores else 0}]
    return {'requirements':len(rows),'functional':functional,'non_functional':nonfunctional,'flagged':flagged,'average_score':round(sum(scores)/len(scores)) if scores else 0,'stories':stories,'coverage':round(covered/len(rows)*100) if rows else 0,'quality_distribution':distribution,'severity_breakdown':[{'label':k.title(),'value':v} for k,v in sev.items()],'issue_breakdown':[{'label':k,'value':v} for k,v in cats.most_common(8)],'quality_trend':trend}

@router.get('/traceability')
def traceability(db:Session=Depends(get_db)):
    reqs=db.scalars(select(Requirement).order_by(Requirement.ref_id)).all(); stories=db.scalars(select(UserStory).order_by(UserStory.ref_id)).all(); story_by_req={s.requirement_id:s for s in stories}
    return [{'requirement':{'id':r.id,'ref_id':r.ref_id,'title':r.title,'coverage':'covered' if r.id in story_by_req else 'missing'},'story':({'id':s.id,'ref_id':s.ref_id,'title':s.title,'coverage':'covered'} if (s:=story_by_req.get(r.id)) else None)} for r in reqs]

@router.get('/analytics/modules')
def modules(db:Session=Depends(get_db)):
    rows=db.scalars(select(Requirement).order_by(Requirement.module,Requirement.ref_id)).all(); grouped={}
    for r in rows:
        item=grouped.setdefault(r.module,{'module':r.module,'totalRequirements':0,'avgScore':0,'flagged':0,'_scores':[]}); item['totalRequirements']+=1; item['_scores'].append(r.quality_score or 0); item['flagged']+=int(r.status=='flagged' or (r.quality_score or 0)<50)
    return [{**{k:v for k,v in x.items() if k!='_scores'},'avgScore':round(sum(x['_scores'])/len(x['_scores'])) if x['_scores'] else 0} for x in grouped.values()]
