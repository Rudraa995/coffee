from fastapi import APIRouter

from ..database import get_db
from ..schemas import MessageResponse, OrderCreate, OrderOut

router = APIRouter(prefix="/api/orders", tags=["orders"])


@router.post("", response_model=MessageResponse)
def create_order(payload: OrderCreate):
    with get_db() as conn:
        cur = conn.execute(
            """
            INSERT INTO orders (
                first_name, last_name, country, address, apartment,
                city, postcode, phone, email
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                payload.first_name,
                payload.last_name,
                payload.country,
                payload.address,
                payload.apartment,
                payload.city,
                payload.postcode,
                payload.phone,
                payload.email,
            ),
        )
        order_id = cur.lastrowid
    return {"id": order_id, "message": "Order placed successfully"}


@router.get("", response_model=list[OrderOut])
def list_orders():
    with get_db() as conn:
        rows = conn.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()
    return [dict(row) for row in rows]
