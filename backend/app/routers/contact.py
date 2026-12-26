from fastapi import APIRouter

from ..database import get_db
from ..schemas import ContactMessageCreate, ContactMessageOut, MessageResponse

router = APIRouter(prefix="/api/contact", tags=["contact"])


@router.post("", response_model=MessageResponse)
def create_contact_message(payload: ContactMessageCreate):
    with get_db() as conn:
        cur = conn.execute(
            """
            INSERT INTO contact_messages (name, email, subject, message)
            VALUES (?, ?, ?, ?)
            """,
            (payload.name, payload.email, payload.subject, payload.message),
        )
        message_id = cur.lastrowid
    return {"id": message_id, "message": "Message sent successfully"}


@router.get("", response_model=list[ContactMessageOut])
def list_contact_messages():
    with get_db() as conn:
        rows = conn.execute(
            "SELECT * FROM contact_messages ORDER BY id DESC"
        ).fetchall()
    return [dict(row) for row in rows]
