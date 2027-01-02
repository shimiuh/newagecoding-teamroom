#!/usr/bin/env python3
from __future__ import annotations

import argparse
import re
from dataclasses import dataclass
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
PROTOCOL_DIR = ROOT / "protocol"


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def count_definitions(definitions_md: str) -> int:
    # Counts rows like: | 1 | Term | Definition |
    return len(re.findall(r"^\|\s*\d+\s*\|\s*[^|]+\|\s*[^|]+?\|?\s*$", definitions_md, flags=re.M))


def library_docs_from_index(index_md: str) -> list[Path]:
    paths: list[Path] = []
    in_library = False
    for line in index_md.splitlines():
        if line.strip() == "## Library Documents (counted toward the 20-document target)":
            in_library = True
            continue
        if in_library and line.startswith("## "):
            # next top-level section ends library region
            break
        if not in_library:
            continue
        m = re.match(r"^\-\s+`([^`]+)`\s*$", line)
        if not m:
            continue
        rel = m.group(1)
        paths.append(ROOT / rel)
    return paths


@dataclass(frozen=True)
class MainPoint:
    title: str
    body: str


def strip_code_blocks(text: str) -> str:
    # Remove fenced code blocks ```...```
    return re.sub(r"```.*?```", "", text, flags=re.S)


def strip_tables(text: str) -> str:
    # Remove markdown tables (simple heuristic)
    return "\n".join([ln for ln in text.splitlines() if not ln.lstrip().startswith("|")])


def word_count(text: str) -> int:
    words = re.findall(r"[A-Za-z0-9][A-Za-z0-9'_-]*", text)
    return len(words)


def extract_main_points(doc_md: str) -> list[MainPoint]:
    # Main points are headings starting with "## "
    headings = list(re.finditer(r"^##\s+(.+?)\s*$", doc_md, flags=re.M))
    points: list[MainPoint] = []
    for i, h in enumerate(headings):
        title = h.group(1).strip()
        start = h.end()
        end = headings[i + 1].start() if i + 1 < len(headings) else len(doc_md)
        body = doc_md[start:end].strip()
        points.append(MainPoint(title=title, body=body))
    return points


def main() -> int:
    parser = argparse.ArgumentParser(description="Protocol Gold Master readiness checker.")
    parser.add_argument("--strict", action="store_true", help="Exit non-zero if readiness is not met.")
    parser.add_argument("--min-library-docs", type=int, default=20)
    parser.add_argument("--min-definitions", type=int, default=100)
    parser.add_argument("--main-points-per-doc", type=int, default=20)
    parser.add_argument("--min-words-per-point", type=int, default=400)
    args = parser.parse_args()

    index_path = PROTOCOL_DIR / "index.md"
    definitions_path = PROTOCOL_DIR / "definitions.md"

    index_md = read_text(index_path) if index_path.exists() else ""
    definitions_md = read_text(definitions_path) if definitions_path.exists() else ""

    defs = count_definitions(definitions_md)
    library_docs = library_docs_from_index(index_md) if index_md else []

    problems: list[str] = []

    if defs < args.min_definitions:
        problems.append(f"Definitions: {defs} < {args.min_definitions} (protocol/definitions.md)")

    if len(library_docs) < args.min_library_docs:
        problems.append(f"Library docs: {len(library_docs)} < {args.min_library_docs} (protocol/index.md)")

    per_doc_reports: list[str] = []
    for doc_path in library_docs:
        if not doc_path.exists():
            problems.append(f"Missing library doc: {doc_path.relative_to(ROOT)}")
            continue
        md = read_text(doc_path)
        points = extract_main_points(md)
        if len(points) != args.main_points_per_doc:
            problems.append(
                f"{doc_path.relative_to(ROOT)} main points: {len(points)} != {args.main_points_per_doc}"
            )
            continue
        for idx, p in enumerate(points, start=1):
            cleaned = strip_tables(strip_code_blocks(p.body))
            wc = word_count(cleaned)
            if wc < args.min_words_per_point:
                per_doc_reports.append(
                    f"{doc_path.relative_to(ROOT)} :: point {idx} ({p.title}) words={wc} < {args.min_words_per_point}"
                )

    ready = not problems and not per_doc_reports

    print("Protocol Readiness Report")
    print(f"- Definitions: {defs} (min {args.min_definitions})")
    print(f"- Library docs (from index): {len(library_docs)} (min {args.min_library_docs})")
    print(f"- Main points per doc: {args.main_points_per_doc}")
    print(f"- Min words per point: {args.min_words_per_point}")
    print(f"- Ready: {'YES' if ready else 'NO'}")

    if problems:
        print("\nHard problems:")
        for p in problems:
            print(f"- {p}")

    if per_doc_reports:
        print("\nWord-count gaps (first 50):")
        for line in per_doc_reports[:50]:
            print(f"- {line}")
        if len(per_doc_reports) > 50:
            print(f"- ... plus {len(per_doc_reports) - 50} more")

    return 0 if (ready or not args.strict) else 2


if __name__ == "__main__":
    raise SystemExit(main())

