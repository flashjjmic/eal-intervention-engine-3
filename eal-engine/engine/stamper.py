"""
PDF Stamping Engine

Overlays personalised text onto the FlashAcademy EAL Welcome Pack PDF
using ReportLab for overlay creation and pypdf for merging.

Only the cover page (page 1) and "All About Me" page (page 2) are stamped.
The remaining 28 pages are preserved exactly as designed.
"""

import json
import io
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen import canvas

BASE_DIR = Path(__file__).resolve().parent.parent / "templates"
BASE_PDF_PATH = BASE_DIR / "base_pdfs" / "EAL_Welcome_Pack.pdf"
COORD_MAP_PATH = BASE_DIR / "coordinate_maps" / "welcome_pack.json"


def load_coord_map() -> dict:
    with open(COORD_MAP_PATH) as f:
        return json.load(f)


def create_overlay(
    page_width: float,
    page_height: float,
    fields: dict[str, dict],
    values: dict[str, str],
) -> io.BytesIO:
    """Create a single-page ReportLab overlay PDF with text at mapped coordinates."""
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=(page_width, page_height))

    for field_name, coords in fields.items():
        if field_name.startswith("_"):
            continue
        value = values.get(field_name, "")
        if not value:
            continue

        c.setFont(coords["font"], coords["size"])
        c.drawString(coords["x"], coords["y_rl"], value)

    c.save()
    buf.seek(0)
    return buf


def stamp_welcome_pack(
    student_name: str,
    year_group: str,
    home_language: str,
    teacher_name: str = "",
) -> bytes:
    """
    Stamp the EAL Welcome Pack with student details.

    Page 1 (cover): student name, year group, home language, teacher name
    Page 2 (All About Me): student name
    Pages 3–30: passed through unchanged
    """
    coord_map = load_coord_map()
    reader = PdfReader(str(BASE_PDF_PATH))
    writer = PdfWriter()

    page_width = float(reader.pages[0].mediabox.width)
    page_height = float(reader.pages[0].mediabox.height)

    values = {
        "student_name": student_name,
        "year_group": year_group,
        "home_language": home_language,
        "teacher_name": teacher_name,
    }

    for page_idx, page in enumerate(reader.pages):
        page_key = f"page_{page_idx + 1}"

        if page_key in coord_map:
            overlay_buf = create_overlay(
                page_width, page_height,
                coord_map[page_key],
                values,
            )
            overlay_reader = PdfReader(overlay_buf)
            if overlay_reader.pages:
                page.merge_page(overlay_reader.pages[0])

        writer.add_page(page)

    output = io.BytesIO()
    writer.write(output)
    return output.getvalue()
