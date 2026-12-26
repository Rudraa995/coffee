from fastapi import APIRouter

from ..database import get_db
from ..schemas import AppointmentCreate, AppointmentOut, MessageResponse

router = APIRouter(prefix="/api/appointments", tags=["appointments"])


@router.post("", response_model=MessageResponse)
def create_appointment(payload: AppointmentCreate):
    with get_db() as conn:
        cur = conn.execute(
            """
            INSERT INTO appointments (first_name, last_name, date, time, phone, message)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                payload.first_name,
                payload.last_name,
                payload.date,
                payload.time,
                payload.phone,
                payload.message,
            ),
        )
        appointment_id = cur.lastrowid
    return {"id": appointment_id, "message": "Appointment request received"}


@router.get("", response_model=list[AppointmentOut])
def list_appointments():
    with get_db() as conn:
        rows = conn.execute(
            "SELECT * FROM appointments ORDER BY id DESC"
        ).fetchall()
    return [dict(row) for row in rows]
