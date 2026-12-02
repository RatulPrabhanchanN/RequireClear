from datetime import datetime
from pydantic import BaseModel, Field
class RequirementCreate(BaseModel):
    title:str=Field(min_length=2,max_length=200); text:str=Field(min_length=5); module:str='General'; type:str='functional'; priority:str='medium'; author:str='Product Team'
class RequirementOut(RequirementCreate):
    id:int; ref_id:str; status:str; quality_score:int; updated_at:datetime
class RequirementUpdate(BaseModel):
    status:str|None=None; priority:str|None=None; title:str|None=None; text:str|None=None
class AnalyzeRequest(BaseModel):
    text:str=Field(min_length=5); title:str|None=None; requirement_id:int|None=None
class AnalysisOut(BaseModel):
    requirement_id:int|None=None; quality_score:int; sub_scores:list[dict]; issues:list[dict]; improved_text:str; rationale:list[str]; story:dict|None=None; ai_mode:str|None=None; ai_error:str|None=None; model:str|None=None
