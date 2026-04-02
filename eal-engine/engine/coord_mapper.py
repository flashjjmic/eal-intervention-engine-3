"""
Developer utility — inspect PDF coordinates with pdfplumber.

Usage:
    python -m engine.coord_mapper templates/base_pdfs/EAL_Welcome_Pack.pdf 0

Remember: y_reportlab = page_height - pdfplumber_top
Page height for this PDF: 841.9 pts (A4 portrait)
"""

import sys
from pathlib import Path


def inspect_page(pdf_path: str, page_num: int) -> None:
    try:
        import pdfplumber
    except ImportError:
        print("Install pdfplumber: pip install pdfplumber")
        return

    with pdfplumber.open(pdf_path) as pdf:
        if page_num >= len(pdf.pages):
            print(f"Page {page_num} not found. PDF has {len(pdf.pages)} pages.")
            return

        page = pdf.pages[page_num]
        page_height = float(page.height)

        print(f"\n--- Page {page_num + 1} ---")
        print(f"Dimensions: {page.width} x {page.height} pts")
        print(f"\nText blocks (pdfplumber coords → ReportLab y):\n")

        words = page.extract_words()
        for w in words:
            y_rl = round(page_height - float(w["top"]), 1)
            print(
                f"  x={round(float(w['x0']),1):>6}  "
                f"y_plumber={round(float(w['top']),1):>6}  "
                f"y_rl={y_rl:>6}  "
                f"text=\"{w['text']}\""
            )


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python -m engine.coord_mapper <pdf_path> <page_num>")
        sys.exit(1)

    inspect_page(sys.argv[1], int(sys.argv[2]))
