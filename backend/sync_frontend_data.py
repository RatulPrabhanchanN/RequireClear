from datetime import datetime
from sqlalchemy import delete
from app.db import Base, engine, SessionLocal
from app.models import Requirement, Analysis, UserStory
from app.services.ai import _demo_analysis

REQUIREMENTS = [
    ("REQ-014", "Order cancellation window", "The system should allow users to cancel an order within a reasonable time frame after purchase.", "Checkout", "functional", "high", "flagged", 42),
    ("REQ-021", "Password complexity", "Passwords must be at least 10 characters and include one uppercase letter, one number, and one special character.", "Authentication", "non-functional", "critical", "approved", 91),
    ("REQ-033", "Inventory sync latency", "The inventory service should sync warehouse stock counts fast enough that customers rarely see stale availability.", "Inventory", "non-functional", "medium", "flagged", 38),
    ("REQ-007", "Guest checkout eligibility", "Users who have not created an account shall be able to complete checkout using a valid email and shipping address, without being prompted to register at any step.", "Checkout", "functional", "high", "approved", 88),
    ("REQ-045", "Refund processing time", "Refunds should be processed quickly and the customer should be notified appropriately.", "Payments", "functional", "high", "flagged", 29),
    ("REQ-052", "Two-factor authentication enrollment", "The system shall allow a user to enroll in two-factor authentication via an authenticator app, and shall require re-verification if the enrolled device is removed.", "Authentication", "functional", "critical", "approved", 94),
    ("REQ-060", "Search result relevance", "Search results should be relevant to what the user is looking for and should load without noticeable delay.", "Catalog", "non-functional", "medium", "flagged", 35),
    ("REQ-018", "Cart persistence across sessions", "A signed-in user's cart contents shall persist for 30 days across devices and sessions, and shall be merged (not overwritten) with any items added while signed out.", "Checkout", "functional", "medium", "improved", 76),
    ("REQ-071", "Admin bulk export", "Admins need a way to export stuff for reporting purposes.", "Admin", "functional", "low", "flagged", 21),
    ("REQ-039", "Tax calculation by region", "The system shall calculate applicable sales tax based on the shipping address's jurisdiction at the time the order is placed, using rates from the tax provider integration.", "Payments", "functional", "critical", "approved", 90),
    ("REQ-084", "Notification preferences", "Users should be able to manage their notification preferences somewhere in settings.", "Notifications", "functional", "low", "unreviewed", 46),
    ("REQ-029", "Order history pagination", "The order history view shall load 20 orders per page and shall fetch the next page when the user scrolls within 200px of the bottom, without a full page reload.", "Account", "functional", "medium", "approved", 85),
    ("REQ-096", "Wishlist item limit", "There might be a limit on how many items a user can add to their wishlist, TBD.", "Catalog", "functional", "low", "unreviewed", 18),
    ("REQ-057", "Session timeout", "An authenticated session shall expire after 30 minutes of inactivity, and the user shall be redirected to the sign-in page with their previous location preserved.", "Authentication", "non-functional", "high", "approved", 89),
    ("REQ-063", "Promo code stacking", "The checkout should handle promo codes in a sensible way when a user tries to use more than one.", "Checkout", "functional", "medium", "flagged", 31),
]

STORIES = [
    ("US-014", "Cancel a recent order", "customer", "cancel an order within 60 minutes of placing it", "I can correct a mistake without contacting support", "REQ-014", "in-progress", 3),
    ("US-021", "Create a secure password", "new user", "set a password that meets complexity requirements", "my account is protected against common attacks", "REQ-021", "done", 2),
    ("US-007", "Check out without an account", "first-time shopper", "complete a purchase without creating an account", "I can buy quickly without extra friction", "REQ-007", "done", 5),
    ("US-052", "Enroll in two-factor authentication", "security-conscious user", "link an authenticator app to my account", "my account has an extra layer of protection", "REQ-052", "done", 5),
    ("US-053", "Re-verify after removing a 2FA device", "returning user", "be re-verified if my authenticator device is removed", "my account stays protected if I lose my device", "REQ-052", "ready", 3),
    ("US-018", "Keep my cart across devices", "returning shopper", "see the same cart on my phone and my laptop", "I don't lose items I already picked out", "REQ-018", "in-progress", 3),
    ("US-039", "See accurate tax at checkout", "customer", "see the correct sales tax for my shipping address", "I know the true total before I pay", "REQ-039", "done", 5),
    ("US-029", "Browse past orders without page reloads", "returning customer", "scroll through my order history", "I can find a past order quickly", "REQ-029", "done", 2),
    ("US-057", "Return to where I left off after a timeout", "signed-in user", "be returned to my previous page after re-signing in", "a session timeout doesn't cost me my place", "REQ-057", "ready", 2),
]

def sync():
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        db.execute(delete(Analysis))
        db.execute(delete(UserStory))
        db.execute(delete(Requirement))
        db.commit()

        req_map = {}
        now = datetime.utcnow()
        for ref, title, text, module, typ, priority, status, score in REQUIREMENTS:
            r = Requirement(
                ref_id=ref, title=title, text=text, module=module, type=typ,
                priority=priority, status=status, quality_score=score,
                author="Product Team", updated_at=now
            )
            db.add(r)
            db.flush()
            req_map[ref] = r

            if status == "flagged":
                try:
                    db.add(Analysis(requirement_id=r.id, **_demo_analysis(text)))
                except Exception:
                    pass

        for ref, title, persona, action, benefit, req_ref, status, points in STORIES:
            r = req_map[req_ref]
            db.add(UserStory(
                ref_id=ref, title=title, persona=persona, action=action,
                benefit=benefit, requirement_id=r.id, status=status,
                points=points,
                acceptance_criteria=[{
                    "id": f"{ref}-AC1",
                    "given": "the user is eligible",
                    "when": "the action is completed",
                    "then": "the system confirms the outcome"
                }]
            ))
        db.commit()
        print(f"SYNC COMPLETE: {len(REQUIREMENTS)} requirements and {len(STORIES)} user stories loaded.")

if __name__ == "__main__":
    sync()
