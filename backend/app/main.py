from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import ALLOWED_ORIGINS
from .database import init_db
from .routers import appointments, catalog, contact, orders


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="Coffee Blend API",
    description="FastAPI backend for the Coffee Blend website",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(appointments.router)
app.include_router(contact.router)
app.include_router(orders.router)
app.include_router(catalog.router)


@app.get("/api/health", tags=["health"])
def health():
    return {"status": "ok"}
