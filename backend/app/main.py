from contextlib import asynccontextmanager
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from .config import settings
from .db import Base, engine
from .seed import seed
from .routers import requirements, stories, dashboard
@asynccontextmanager
async def lifespan(app:FastAPI):
    Base.metadata.create_all(bind=engine); seed(); yield
app=FastAPI(title='RequireClear API',version='2.0.0',lifespan=lifespan)
app.add_middleware(CORSMiddleware,allow_origins=settings.cors_list,allow_credentials=True,allow_methods=['*'],allow_headers=['*'])
app.include_router(requirements.router);app.include_router(stories.router);app.include_router(dashboard.router)
@app.get('/api/health')
def health():
    mode=settings.ai_provider if (settings.ai_provider.lower()=='gemini' and settings.gemini_api_key) else ('openai' if settings.openai_api_key else 'demo')
    return {'status':'ok','service':'requireclear-api','ai_mode':mode,'model':settings.gemini_model if mode=='gemini' else settings.openai_model if mode=='openai' else 'deterministic-demo'}
DIST=Path(__file__).resolve().parents[2]/'dist'
if DIST.exists(): app.mount('/',StaticFiles(directory=DIST,html=True),name='frontend')
