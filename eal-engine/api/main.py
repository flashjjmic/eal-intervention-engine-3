"""
FastAPI backend for the EAL Resource Generation Engine.
Runs locally on localhost:8000 — no external API calls.

Start with:
    cd eal-engine
    pip install -r requirements.txt
    uvicorn api.main:app --reload --port 8000
"""

import sys
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pydantic import BaseModel

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from engine.stamper import stamp_welcome_pack

app = FastAPI(
    title="FlashAcademy EAL Engine",
    version="3.0.0",
    description="Local PDF stamping engine for EAL Welcome Packs",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "http://127.0.0.1:3002",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


class StampRequest(BaseModel):
    student_name: str
    year_group: str = ""
    home_language: str = ""
    teacher_name: str = ""


@app.get("/health")
def health():
    return {"status": "ok", "engine": "FlashAcademy EAL Engine 3.0"}


@app.post("/stamp-pack")
def stamp_pack(req: StampRequest):
    """Stamp the EAL Welcome Pack PDF with personalised student data on the cover page."""
    try:
        pdf_bytes = stamp_welcome_pack(
            student_name=req.student_name,
            year_group=req.year_group,
            home_language=req.home_language,
            teacher_name=req.teacher_name,
        )

        filename = f"Welcome_Pack_{req.student_name.replace(' ', '_')}.pdf"

        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{filename}"'},
        )

    except FileNotFoundError:
        raise HTTPException(
            status_code=404,
            detail="Base PDF template not found. Ensure EAL_Welcome_Pack.pdf is in eal-engine/templates/base_pdfs/",
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
