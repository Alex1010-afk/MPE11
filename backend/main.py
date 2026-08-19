"""
MPE Platform - Python Backend (FastAPI)

Usage:
    cd backend
    pip install -r requirements.txt
    uvicorn main:app --reload --port 8000

All tool routers are auto-registered from the routers/ directory.
To add a new tool:
  1. Create a new file in routers/ (e.g., my_tool.py)
  2. Define a FastAPI APIRouter in that file
  3. Import and include it below
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import spc_engine, tool_wrapper

app = FastAPI(
    title="MPE Platform API",
    description="Backend engine for MPE App Store tools",
    version="1.0.0",
)

# CORS - allow frontend to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict to your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register tool routers
app.include_router(spc_engine.router, prefix="/api/tools/spc", tags=["SPC Engine"])
app.include_router(tool_wrapper.router, prefix="/api/tools/external", tags=["External Tools"])


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "mpe-platform-backend"}
