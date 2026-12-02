from datetime import datetime
import io

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..models import Requirement, Analysis, UserStory
from ..schemas import (
    RequirementCreate,
    RequirementOut,
    RequirementUpdate,
    AnalyzeRequest,
    AnalysisOut,
)
from ..services.ai import analyze_requirement, _demo_analysis


router = APIRouter(
    prefix="/api",
    tags=["requirements"],
)


# ---------------------------------------------------------------------------
# HELPERS
# ---------------------------------------------------------------------------

def next_ref(db: Session) -> str:
    refs = db.scalars(
        select(Requirement.ref_id)
    ).all()

    numbers = []

    for ref in refs:
        try:
            numbers.append(
                int(str(ref).split("-")[-1])
            )
        except (ValueError, TypeError):
            continue

    next_number = (
        max(numbers) + 1
        if numbers
        else 1
    )

    return f"REQ-{next_number:03d}"


def next_story_ref(db: Session) -> str:
    refs = db.scalars(
        select(UserStory.ref_id)
    ).all()

    numbers = []

    for ref in refs:
        try:
            numbers.append(
                int(str(ref).split("-")[-1])
            )
        except (ValueError, TypeError):
            continue

    next_number = (
        max(numbers) + 1
        if numbers
        else 1
    )

    return f"US-{next_number:03d}"


def story_to_dict(story):
    if not story:
        return None

    return {
        "id": story.id,
        "ref_id": story.ref_id,
        "title": story.title,
        "persona": story.persona,
        "action": story.action,
        "benefit": story.benefit,
        "requirement_id": story.requirement_id,
        "status": story.status,
        "points": story.points,
        "acceptance_criteria": (
            story.acceptance_criteria or []
        ),
    }


def normalize_status(score: int) -> str:
    if score < 50:
        return "flagged"

    if score < 75:
        return "needs-review"

    return "reviewed"


# ---------------------------------------------------------------------------
# REQUIREMENTS
# ---------------------------------------------------------------------------

@router.get(
    "/requirements",
    response_model=list[RequirementOut],
)
def list_requirements(
    db: Session = Depends(get_db),
):
    return db.scalars(
        select(Requirement)
        .order_by(Requirement.ref_id)
    ).all()


@router.get(
    "/requirements/{requirement_id}",
    response_model=RequirementOut,
)
def get_requirement(
    requirement_id: int,
    db: Session = Depends(get_db),
):
    requirement = db.get(
        Requirement,
        requirement_id,
    )

    if not requirement:
        raise HTTPException(
            status_code=404,
            detail="Requirement not found",
        )

    return requirement


@router.post(
    "/requirements",
    response_model=RequirementOut,
    status_code=201,
)
def create_requirement(
    payload: RequirementCreate,
    db: Session = Depends(get_db),
):
    data = payload.model_dump(
        exclude_none=True
    )

    # Make sure the initial requirement is valid.
    title = str(
        data.get("title") or "Untitled requirement"
    ).strip()

    text = str(
        data.get("text") or ""
    ).strip()

    if not text:
        raise HTTPException(
            status_code=400,
            detail="Requirement text cannot be empty.",
        )

    requirement = Requirement(
        ref_id=next_ref(db),
        title=title,
        text=text,
        status="unreviewed",
        quality_score=0,
        updated_at=datetime.utcnow(),
        **{
            key: value
            for key, value in data.items()
            if key not in {"title", "text"}
        },
    )

    db.add(requirement)
    db.commit()
    db.refresh(requirement)

    return requirement


@router.patch(
    "/requirements/{requirement_id}",
    response_model=RequirementOut,
)
def update_requirement(
    requirement_id: int,
    payload: RequirementUpdate,
    db: Session = Depends(get_db),
):
    requirement = db.get(
        Requirement,
        requirement_id,
    )

    if not requirement:
        raise HTTPException(
            status_code=404,
            detail="Requirement not found",
        )

    updates = payload.model_dump(
        exclude_none=True
    )

    for key, value in updates.items():
        if hasattr(requirement, key):
            setattr(
                requirement,
                key,
                value,
            )

    requirement.updated_at = datetime.utcnow()

    db.commit()
    db.refresh(requirement)

    return requirement


@router.delete(
    "/requirements/{requirement_id}",
)
def delete_requirement(
    requirement_id: int,
    db: Session = Depends(get_db),
):
    requirement = db.get(
        Requirement,
        requirement_id,
    )

    if not requirement:
        raise HTTPException(
            status_code=404,
            detail="Requirement not found",
        )

    # Explicitly remove dependent records so this also works
    # reliably with SQLite.
    analysis = db.scalar(
        select(Analysis).where(
            Analysis.requirement_id
            == requirement_id
        )
    )

    if analysis:
        db.delete(analysis)

    stories = db.scalars(
        select(UserStory).where(
            UserStory.requirement_id
            == requirement_id
        )
    ).all()

    for story in stories:
        db.delete(story)

    db.delete(requirement)

    db.commit()

    return {
        "ok": True,
        "deleted_id": requirement_id,
    }


# ---------------------------------------------------------------------------
# AI ANALYSIS
# ---------------------------------------------------------------------------

@router.post(
    "/requirements/analyze",
    response_model=AnalysisOut,
)
def analyze(
    payload: AnalyzeRequest,
    db: Session = Depends(get_db),
):
    if (
        not payload.requirement_id
        and not payload.text
    ):
        raise HTTPException(
            status_code=400,
            detail="Requirement text is required.",
        )

    # ---------------------------------------------------------
    # Resolve source requirement.
    # ---------------------------------------------------------

    if payload.requirement_id:
        requirement = db.get(
            Requirement,
            payload.requirement_id,
        )

        if not requirement:
            raise HTTPException(
                status_code=404,
                detail="Requirement not found",
            )

        source_text = (
            requirement.text or ""
        ).strip()

        source_title = (
            requirement.title
            or "Untitled requirement"
        )

    else:
        requirement = None

        source_text = (
            payload.text or ""
        ).strip()

        source_title = (
            payload.title
            or "Untitled requirement"
        )

    if not source_text:
        raise HTTPException(
            status_code=400,
            detail="Requirement text cannot be empty.",
        )

    # ---------------------------------------------------------
    # Run AI.
    # ---------------------------------------------------------

    try:
        result = analyze_requirement(
            source_text,
            source_title,
        )

    except Exception as exc:
        # Absolute last-resort protection.
        result = _demo_analysis(
            source_text,
            source_title,
        )

        result["ai_mode"] = "local-fallback"
        result["ai_error"] = (
            f"AI provider error: "
            f"{type(exc).__name__}"
        )

    # ---------------------------------------------------------
    # Normalize critical fields.
    # ---------------------------------------------------------

    quality_score = max(
        0,
        min(
            100,
            int(
                result.get(
                    "quality_score",
                    0,
                )
                or 0
            ),
        ),
    )

    sub_scores = (
        result.get("sub_scores")
        or []
    )

    issues = (
        result.get("issues")
        or []
    )

    improved_text = (
        result.get("improved_text")
        or source_text
    )

    rationale = (
        result.get("rationale")
        or []
    )

    # ---------------------------------------------------------
    # Persist analysis if linked to a requirement.
    # ---------------------------------------------------------

    story = None

    if requirement:

        requirement.quality_score = (
            quality_score
        )

        requirement.status = normalize_status(
            quality_score
        )

        requirement.updated_at = (
            datetime.utcnow()
        )

        analysis = db.scalar(
            select(Analysis).where(
                Analysis.requirement_id
                == requirement.id
            )
        )

        if analysis:
            analysis.quality_score = (
                quality_score
            )
            analysis.sub_scores = (
                sub_scores
            )
            analysis.issues = issues
            analysis.improved_text = (
                improved_text
            )
            analysis.rationale = rationale

        else:
            analysis = Analysis(
                requirement_id=requirement.id,
                quality_score=quality_score,
                sub_scores=sub_scores,
                issues=issues,
                improved_text=improved_text,
                rationale=rationale,
            )

            db.add(analysis)

        # -----------------------------------------------------
        # User story
        # -----------------------------------------------------

        raw_story = (
            result.get("story")
            or {}
        )

        if not isinstance(
            raw_story,
            dict,
        ):
            raw_story = {}

        persona = (
            raw_story.get("persona")
            or "user"
        )

        action = (
            raw_story.get("action")
            or requirement.title
            or "complete the intended task"
        )

        benefit = (
            raw_story.get("benefit")
            or "achieve the expected outcome"
        )

        criteria = (
            raw_story.get(
                "acceptanceCriteria"
            )
            or raw_story.get(
                "acceptance_criteria"
            )
            or []
        )

        if not isinstance(
            criteria,
            list,
        ):
            criteria = []

        existing_story = db.scalar(
            select(UserStory).where(
                UserStory.requirement_id
                == requirement.id
            )
        )

        if existing_story:

            existing_story.persona = persona
            existing_story.action = action
            existing_story.benefit = benefit

            if criteria:
                existing_story.acceptance_criteria = (
                    criteria
                )

            story = existing_story

        else:

            story = UserStory(
                ref_id=next_story_ref(db),
                title=requirement.title,
                persona=persona,
                action=action,
                benefit=benefit,
                requirement_id=requirement.id,
                status="ready",
                points=3,
                acceptance_criteria=criteria,
            )

            db.add(story)

        db.commit()

        if story:
            db.refresh(story)

    # ---------------------------------------------------------
    # Response
    # ---------------------------------------------------------

    response = {
        "requirement_id": (
            payload.requirement_id
        ),
        "quality_score": quality_score,
        "sub_scores": sub_scores,
        "issues": issues,
        "improved_text": improved_text,
        "rationale": rationale,
        "story": story_to_dict(story),
        "ai_mode": result.get(
            "ai_mode",
            "local-fallback",
        ),
    }

    if result.get("model"):
        response["model"] = result["model"]

    if result.get("ai_error"):
        response["ai_error"] = result[
            "ai_error"
        ]

    return response


# ---------------------------------------------------------------------------
# SAVED ANALYSIS
# ---------------------------------------------------------------------------

@router.get(
    "/requirements/{requirement_id}/analysis",
    response_model=AnalysisOut,
)
def get_analysis(
    requirement_id: int,
    db: Session = Depends(get_db),
):
    requirement = db.get(
        Requirement,
        requirement_id,
    )

    analysis = db.scalar(
        select(Analysis).where(
            Analysis.requirement_id
            == requirement_id
        )
    )

    if not requirement or not analysis:
        raise HTTPException(
            status_code=404,
            detail="Analysis not found",
        )

    story = db.scalar(
        select(UserStory).where(
            UserStory.requirement_id
            == requirement_id
        )
    )

    return {
        "requirement_id": requirement_id,
        "quality_score": (
            analysis.quality_score
        ),
        "sub_scores": (
            analysis.sub_scores or []
        ),
        "issues": (
            analysis.issues or []
        ),
        "improved_text": (
            analysis.improved_text or ""
        ),
        "rationale": (
            analysis.rationale or []
        ),
        "story": story_to_dict(story),
        "ai_mode": "saved",
    }


# ---------------------------------------------------------------------------
# REFERENCE ID LOOKUPS
# ---------------------------------------------------------------------------

@router.get(
    "/requirements/by-ref/{ref_id}",
    response_model=RequirementOut,
)
def by_ref(
    ref_id: str,
    db: Session = Depends(get_db),
):
    requirement = db.scalar(
        select(Requirement).where(
            Requirement.ref_id
            == ref_id
        )
    )

    if not requirement:
        raise HTTPException(
            status_code=404,
            detail="Requirement not found",
        )

    return requirement


@router.get(
    "/requirements/by-ref/{ref_id}/analysis",
    response_model=AnalysisOut,
)
def analysis_by_ref(
    ref_id: str,
    db: Session = Depends(get_db),
):
    requirement = db.scalar(
        select(Requirement).where(
            Requirement.ref_id
            == ref_id
        )
    )

    if not requirement:
        raise HTTPException(
            status_code=404,
            detail="Requirement not found",
        )

    return get_analysis(
        requirement.id,
        db,
    )


# ---------------------------------------------------------------------------
# DOCUMENT UPLOAD
# ---------------------------------------------------------------------------

@router.post(
    "/requirements/upload",
)
async def upload_requirements(
    file: UploadFile = File(...),
):
    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="A file is required.",
        )

    data = await file.read()

    if not data:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is empty.",
        )

    filename = file.filename.lower()

    text = ""

    # ---------------------------------------------------------
    # TXT / Markdown
    # ---------------------------------------------------------

    if filename.endswith(
        (
            ".txt",
            ".md",
            ".markdown",
        )
    ):
        text = data.decode(
            "utf-8",
            errors="ignore",
        )

    # ---------------------------------------------------------
    # PDF
    # ---------------------------------------------------------

    elif filename.endswith(".pdf"):

        try:
            from pypdf import PdfReader

            reader = PdfReader(
                io.BytesIO(data)
            )

            text = "\n".join(
                page.extract_text() or ""
                for page in reader.pages
            )

        except Exception as exc:
            raise HTTPException(
                status_code=400,
                detail=(
                    "Unable to read the PDF: "
                    f"{type(exc).__name__}"
                ),
            )

    # ---------------------------------------------------------
    # DOCX
    # ---------------------------------------------------------

    elif filename.endswith(".docx"):

        try:
            from docx import Document

            document = Document(
                io.BytesIO(data)
            )

            text = "\n".join(
                paragraph.text
                for paragraph in document.paragraphs
                if paragraph.text.strip()
            )

        except Exception as exc:
            raise HTTPException(
                status_code=400,
                detail=(
                    "Unable to read the DOCX: "
                    f"{type(exc).__name__}"
                ),
            )

    else:
        raise HTTPException(
            status_code=400,
            detail=(
                "Supported files: "
                "PDF, DOCX, TXT, Markdown"
            ),
        )

    # ---------------------------------------------------------
    # Extract useful requirement-sized lines.
    # ---------------------------------------------------------

    lines = [
        line.strip()
        for line in text.splitlines()
        if line.strip()
    ]

    chunks = [
        line
        for line in lines
        if len(line) >= 10
    ][:50]

    # If the document doesn't have useful line breaks,
    # return the complete extracted text.
    if not chunks and text.strip():
        chunks = [
            text.strip()
        ]

    return {
        "filename": file.filename,
        "requirements": chunks,
        "count": len(chunks),
    }