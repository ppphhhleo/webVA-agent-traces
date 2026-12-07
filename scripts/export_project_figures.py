"""Export the three-trial manuscript figures for the project landing page.

Usage: python scripts/export_project_figures.py /path/to/manuscript
Requires PyMuPDF. Source PDFs are copied unchanged; SVG text is outlined so
browser rendering does not depend on locally installed manuscript fonts.
"""

import argparse
import hashlib
import json
from pathlib import Path
import shutil

import fitz


FIGURES = {
    "study-design": "figs/agent-traces-pipeline.pdf",
    "work-visibility": "figs/trials3/working_round_share.pdf",
    "behavior-profiles": "figs/trials3/combined_bullet_all30.pdf",
    "friction-pathways": "figs/trials3/friction_flows_stacked.pdf",
    "evidence-visibility": "figs/trials3/evidence_visibility_both.pdf",
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manuscript", type=Path)
    args = parser.parse_args()
    destination = Path(__file__).resolve().parents[1] / "assets/project/trials3"
    destination.mkdir(parents=True, exist_ok=True)
    manifest = {
        "cohort": {"va_agent": 360, "human": 120, "gaia": 120,
                   "tasks": 30, "models": 4, "trials_per_model_task": 3},
        "figures": {},
    }
    for name, source_path in FIGURES.items():
        source = args.manuscript / source_path
        with fitz.open(source) as document:
            if len(document) != 1:
                raise ValueError(f"Expected one figure page: {source_path}")
            page = document[0]
            scale = 2200 / page.rect.width
            pixmap = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
            pixmap.save(destination / f"{name}.png")
            (destination / f"{name}.svg").write_text(page.get_svg_image(text_as_path=True))
            manifest["figures"][name] = {
                "source": source_path,
                "source_sha256": hashlib.sha256(source.read_bytes()).hexdigest(),
                "width": pixmap.width, "height": pixmap.height,
            }
        shutil.copyfile(source, destination / f"{name}.pdf")
    (destination / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()
