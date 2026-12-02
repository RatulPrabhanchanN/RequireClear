import json
import time
from typing import Any

from google import genai
from google.genai import types

from ..config import settings


KNOWN_MODELS = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
]


# ---------------------------------------------------------------------------
# LOCAL FALLBACK
# ---------------------------------------------------------------------------

def _demo_analysis(text: str, title: str | None = None) -> dict:
    lower = text.lower()
    words = len(text.split())

    vague_terms = [
        "reasonable",
        "quickly",
        "fast",
        "soon",
        "appropriate",
        "appropriately",
        "user-friendly",
        "easy",
        "etc",
        "somehow",
        "as needed",
        "optimal",
        "seamless",
    ]

    found = [word for word in vague_terms if word in lower]

    score = max(
        18,
        min(
            96,
            88
            - (len(found) * 11)
            - (0 if words >= 28 else 8 if words >= 16 else 18),
        ),
    )

    issues: list[dict[str, Any]] = []

    if found:
        issues.append(
            {
                "id": "I-001",
                "severity": "critical" if len(found) >= 2 else "warning",
                "category": "Ambiguity",
                "description": (
                    f"Subjective wording ({', '.join(found[:3])}) is not "
                    "measurable enough for consistent implementation or testing."
                ),
                "span": found[0],
            }
        )

    if words < 22:
        issues.append(
            {
                "id": "I-002",
                "severity": "warning",
                "category": "Completeness",
                "description": (
                    "The requirement does not define enough conditions, "
                    "actors, measurable outcomes, or edge-case behavior."
                ),
                "span": None,
            }
        )

    if not any(
        word in lower
        for word in ["shall", "must", "should", "system will", "system shall"]
    ):
        issues.append(
            {
                "id": "I-003",
                "severity": "minor",
                "category": "Testability",
                "description": (
                    "The required system behavior is not expressed as "
                    "an enforceable statement."
                ),
                "span": None,
            }
        )

    if not any(
        word in lower
        for word in ["when", "within", "after", "before", "if", "once"]
    ):
        issues.append(
            {
                "id": "I-004",
                "severity": "minor",
                "category": "Testability",
                "description": (
                    "No explicit trigger, timing condition, or boundary "
                    "is stated."
                ),
                "span": None,
            }
        )

    clarity = max(20, min(98, score + 4 - len(found) * 2))
    completeness = max(18, min(98, score - 4))
    testability = max(20, min(98, score - 1 - len(found) * 3))
    consistency = max(20, min(98, score + 7))

    improved = text.strip().rstrip(".")

    if issues:
        improved += (
            ". The system shall define the applicable actor, trigger, "
            "measurable time or threshold, expected outcome, and behavior "
            "for relevant edge cases so the requirement can be objectively verified."
        )

    story = {
        "persona": "customer",
        "action": "complete the behavior described by the requirement",
        "benefit": (
            "the expected system behavior is predictable and testable"
        ),
        "acceptanceCriteria": [
            {
                "id": "AC-01",
                "given": "the applicable preconditions are satisfied",
                "when": "the requirement behavior is triggered",
                "then": "the system produces the specified outcome",
            }
        ],
    }

    return {
        "quality_score": score,
        "sub_scores": [
            {
                "label": "Clarity",
                "value": clarity,
                "description": (
                    "How precise and understandable the requirement is."
                ),
            },
            {
                "label": "Completeness",
                "value": completeness,
                "description": (
                    "Whether actors, conditions and outcomes are specified."
                ),
            },
            {
                "label": "Testability",
                "value": testability,
                "description": (
                    "Whether the behavior can be verified with objective tests."
                ),
            },
            {
                "label": "Consistency",
                "value": consistency,
                "description": (
                    "Whether the wording avoids conflicting or unstable language."
                ),
            },
        ],
        "issues": issues,
        "improved_text": improved,
        "rationale": [
            "Replaces subjective wording with measurable engineering language.",
            "Makes the expected behavior easier to verify during implementation and QA.",
            "Adds explicit conditions and outcomes without changing the stated business intent.",
        ],
        "story": story,
        "ai_mode": "local-fallback",
        "model": "local-rule-engine",
    }


# ---------------------------------------------------------------------------
# NORMALIZATION
# ---------------------------------------------------------------------------

def _safe_int(value: Any, default: int = 0) -> int:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


def _normalize(result: dict | None) -> dict:
    result = result or {}

    score = max(
        0,
        min(
            100,
            _safe_int(result.get("quality_score"), 0),
        ),
    )

    # -------------------------
    # Sub scores
    # -------------------------

    subs = result.get("sub_scores") or []

    if isinstance(subs, dict):
        subs = [
            {
                "label": str(key).replace("_", " ").title(),
                "value": value,
                "description": "AI quality dimension.",
            }
            for key, value in subs.items()
        ]

    normalized_subs = []

    for item in subs:
        if not isinstance(item, dict):
            continue

        value = max(
            0,
            min(
                100,
                _safe_int(item.get("value"), score),
            ),
        )

        normalized_subs.append(
            {
                "label": item.get("label", "Quality dimension"),
                "value": value,
                "description": item.get(
                    "description",
                    "AI quality signal.",
                ),
            }
        )

    # -------------------------
    # Issues
    # -------------------------

    issues = []

    for index, item in enumerate(result.get("issues") or []):
        if isinstance(item, str):
            item = {"description": item}

        if not isinstance(item, dict):
            continue

        issues.append(
            {
                "id": item.get(
                    "id",
                    f"I-{index + 1:03d}",
                ),
                "severity": str(
                    item.get("severity", "warning")
                ).lower(),
                "category": item.get(
                    "category",
                    item.get("type", "Issue"),
                ),
                "description": item.get(
                    "description",
                    item.get("message", ""),
                ),
                "span": item.get("span"),
            }
        )

    # -------------------------
    # Rationale
    # -------------------------

    rationale = result.get("rationale") or []

    if isinstance(rationale, str):
        rationale = [rationale]

    if not isinstance(rationale, list):
        rationale = []

    rationale = [
        str(item)
        for item in rationale
        if item is not None
    ]

    # -------------------------
    # Story
    # -------------------------

    story = result.get("story")

    if isinstance(story, dict):
        acceptance = story.get("acceptanceCriteria") or []

        if not isinstance(acceptance, list):
            acceptance = []

        normalized_acceptance = []

        for index, criterion in enumerate(acceptance):
            if not isinstance(criterion, dict):
                continue

            normalized_acceptance.append(
                {
                    "id": criterion.get(
                        "id",
                        f"AC-{index + 1:02d}",
                    ),
                    "given": criterion.get(
                        "given",
                        "the applicable preconditions are satisfied",
                    ),
                    "when": criterion.get(
                        "when",
                        "the requirement behavior is triggered",
                    ),
                    "then": criterion.get(
                        "then",
                        "the system produces the specified outcome",
                    ),
                }
            )

        story = {
            "persona": story.get("persona", "user"),
            "action": story.get(
                "action",
                "use the required system behavior",
            ),
            "benefit": story.get(
                "benefit",
                "the expected behavior is predictable and testable",
            ),
            "acceptanceCriteria": normalized_acceptance,
        }

    return {
        "quality_score": score,
        "sub_scores": normalized_subs,
        "issues": issues,
        "improved_text": (
            result.get("improved_text")
            or result.get("improved_requirement")
            or ""
        ),
        "rationale": rationale,
        "story": story,
        "ai_mode": result.get("ai_mode", "gemini"),
        "model": result.get("model"),
    }


# ---------------------------------------------------------------------------
# GEMINI
# ---------------------------------------------------------------------------

def _gemini_once(
    client,
    model: str,
    prompt: str,
    schema: dict,
):
    config = types.GenerateContentConfig(
        temperature=0.15,
        response_mime_type="application/json",
        response_schema=schema,
    )

    return client.models.generate_content(
        model=model,
        contents=prompt,
        config=config,
    )


def _build_schema() -> dict:
    return {
        "type": "object",
        "properties": {
            "quality_score": {
                "type": "integer",
            },
            "sub_scores": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "label": {
                            "type": "string",
                        },
                        "value": {
                            "type": "integer",
                        },
                        "description": {
                            "type": "string",
                        },
                    },
                    "required": [
                        "label",
                        "value",
                        "description",
                    ],
                },
            },
            "issues": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "string",
                        },
                        "severity": {
                            "type": "string",
                        },
                        "category": {
                            "type": "string",
                        },
                        "description": {
                            "type": "string",
                        },
                        "span": {
                            "type": "string",
                        },
                    },
                    "required": [
                        "id",
                        "severity",
                        "category",
                        "description",
                    ],
                },
            },
            "improved_text": {
                "type": "string",
            },
            "rationale": {
                "type": "array",
                "items": {
                    "type": "string",
                },
            },
            "story": {
                "type": "object",
                "properties": {
                    "persona": {
                        "type": "string",
                    },
                    "action": {
                        "type": "string",
                    },
                    "benefit": {
                        "type": "string",
                    },
                    "acceptanceCriteria": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "id": {
                                    "type": "string",
                                },
                                "given": {
                                    "type": "string",
                                },
                                "when": {
                                    "type": "string",
                                },
                                "then": {
                                    "type": "string",
                                },
                            },
                            "required": [
                                "id",
                                "given",
                                "when",
                                "then",
                            ],
                        },
                    },
                },
                "required": [
                    "persona",
                    "action",
                    "benefit",
                    "acceptanceCriteria",
                ],
            },
        },
        "required": [
            "quality_score",
            "sub_scores",
            "issues",
            "improved_text",
            "rationale",
            "story",
        ],
    }


def _build_prompt(text: str, title: str | None) -> str:
    return f"""
You are RequireClear, a senior software requirements engineer.

Analyze the software requirement below.

TITLE:
{title or "Untitled"}

REQUIREMENT:
{text}

Rules:

1. Preserve the original business intent.
2. Never invent product facts, users, APIs, databases, technologies, or
   business rules that are not supported by the requirement.
3. Score quality from 0-100.
4. Evaluate:
   - clarity
   - completeness
   - testability
   - consistency
5. Detect:
   - ambiguity
   - vague wording
   - missing actors
   - missing conditions
   - missing outcomes
   - missing measurable thresholds
   - untestable behavior
   - conflicts
   - security/performance concerns only when explicitly implied
6. Rewrite the requirement into measurable engineering language.
7. Keep the rewritten requirement faithful to the original intent.
8. Provide concise rationale bullets.
9. Generate one concise user story.
10. Generate 2-4 concise Gherkin-style acceptance criteria.
11. Return ONLY valid JSON matching the supplied schema.
""".strip()


# ---------------------------------------------------------------------------
# MAIN ANALYZER
# ---------------------------------------------------------------------------

def analyze_requirement(
    text: str,
    title: str | None = None,
) -> dict:
    """
    Analyze a requirement using Gemini when available.

    If Gemini is unavailable, misconfigured, rate-limited, overloaded,
    times out, or returns invalid data, RequireClear automatically falls back
    to the deterministic local analyzer instead of crashing the API.
    """

    text = (text or "").strip()

    if not text:
        raise ValueError("Requirement text cannot be empty.")

    # ---------------------------------------------------------
    # Check configuration BEFORE creating the Gemini client.
    # ---------------------------------------------------------

    provider = str(
        getattr(settings, "ai_provider", "local")
        or "local"
    ).lower()

    api_key = getattr(
        settings,
        "gemini_api_key",
        None,
    )

    if provider != "gemini" or not api_key:
        return _demo_analysis(text, title)

    # ---------------------------------------------------------
    # Create Gemini client safely.
    # ---------------------------------------------------------

    try:
        client = genai.Client(
            api_key=api_key,
            http_options=types.HttpOptions(
                timeout=30000,
            ),
        )
    except Exception as exc:
        fallback = _demo_analysis(text, title)
        fallback["ai_error"] = (
            f"Gemini client initialization failed: {str(exc)[:200]}"
        )
        return fallback

    schema = _build_schema()
    prompt = _build_prompt(text, title)

    configured_model = getattr(
        settings,
        "gemini_model",
        None,
    )

    models = []

    if configured_model:
        models.append(configured_model)

    for model in KNOWN_MODELS:
        if model not in models:
            models.append(model)

    last_error = None

    # ---------------------------------------------------------
    # Try Gemini models.
    # ---------------------------------------------------------

    for model in models:

        for attempt in range(2):

            try:
                response = _gemini_once(
                    client=client,
                    model=model,
                    prompt=prompt,
                    schema=schema,
                )

                raw_text = getattr(
                    response,
                    "text",
                    None,
                )

                if not raw_text:
                    raise RuntimeError(
                        "Gemini returned an empty response."
                    )

                raw_text = raw_text.strip()

                # Defensive cleanup in case a model still returns
                # markdown fences despite JSON response mode.
                if raw_text.startswith("```"):
                    raw_text = raw_text.replace(
                        "```json",
                        "",
                    ).replace(
                        "```",
                        "",
                    ).strip()

                parsed = json.loads(raw_text)

                result = _normalize(parsed)

                result["ai_mode"] = "gemini"
                result["model"] = model

                return result

            except json.JSONDecodeError as exc:
                last_error = exc
                break

            except Exception as exc:
                last_error = exc

                message = str(exc).upper()

                retryable = any(
                    marker in message
                    for marker in (
                        "429",
                        "503",
                        "500",
                        "502",
                        "504",
                        "UNAVAILABLE",
                        "RESOURCE_EXHAUSTED",
                        "OVERLOADED",
                        "HIGH DEMAND",
                        "TIMEOUT",
                        "DEADLINE",
                        "TEMPORARY",
                    )
                )

                if not retryable:
                    break

                # Small exponential backoff.
                time.sleep(
                    1.5 * (attempt + 1)
                )

    # ---------------------------------------------------------
    # FINAL FALLBACK
    # ---------------------------------------------------------

    fallback = _demo_analysis(
        text,
        title,
    )

    fallback["ai_mode"] = "local-fallback"
    fallback["model"] = "local-rule-engine"

    if last_error:
        fallback["ai_error"] = (
            "Gemini was unavailable, so RequireClear used "
            "its local requirements-quality fallback."
        )

    return fallback