#!/usr/bin/env python3
"""Convert NitroStack tutorial HTML (.page / .content structure) to a plain .docx."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup, NavigableString, Tag
from docx import Document
from docx.enum.text import WD_PARAGRAPH_ALIGNMENT
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt

IMAGE_PLACEHOLDER = "[IMAGE SHOULD BE INSERTED HERE]"


def add_hyperlink(paragraph, text: str, url: str) -> None:
    part = paragraph.part
    r_id = part.relate_to(url, RT.HYPERLINK, is_external=True)
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), r_id)
    new_run = OxmlElement("w:r")
    rPr = OxmlElement("w:rPr")
    u = OxmlElement("w:u")
    u.set(qn("w:val"), "single")
    rPr.append(u)
    new_run.append(rPr)
    t = OxmlElement("w:t")
    t.set(qn("xml:space"), "preserve")
    t.text = text
    new_run.append(t)
    hyperlink.append(new_run)
    paragraph._p.append(hyperlink)


def add_runs_from_node(paragraph, node: Tag | NavigableString) -> None:
    if isinstance(node, NavigableString):
        s = str(node)
        if s:
            paragraph.add_run(s)
        return
    if not isinstance(node, Tag):
        return
    name = node.name.lower()
    if name in ("script", "style", "svg"):
        return
    if name == "br":
        paragraph.add_run("\n")
        return
    if name in ("strong", "b"):
        r = paragraph.add_run(node.get_text())
        r.bold = True
        return
    if name in ("em", "i") or ("italic" in (node.get("class") or [])):
        r = paragraph.add_run(node.get_text())
        r.italic = True
        return
    if name == "code":
        r = paragraph.add_run(node.get_text())
        r.font.name = "Courier New"
        r.font.size = Pt(10)
        return
    if name == "a":
        href = (node.get("href") or "").strip()
        label = node.get_text()
        if href:
            add_hyperlink(paragraph, label, href)
        else:
            paragraph.add_run(label)
        return
    for child in node.children:
        add_runs_from_paragraph_content(paragraph, child)


def add_runs_from_paragraph_content(paragraph, node) -> None:
    if isinstance(node, NavigableString):
        s = str(node)
        if s:
            paragraph.add_run(s)
        return
    if isinstance(node, Tag):
        add_runs_from_node(paragraph, node)


def normalize_paragraph_whitespace(paragraph) -> None:
    runs = [r for r in paragraph.runs if r.text is not None]
    if not runs:
        return
    runs[0].text = runs[0].text.lstrip("\n \t\r")
    runs[-1].text = runs[-1].text.rstrip("\n \t\r")


def add_paragraph_from_tag(doc: Document, p_tag: Tag) -> None:
    p = doc.add_paragraph()
    for child in p_tag.children:
        add_runs_from_paragraph_content(p, child)
    normalize_paragraph_whitespace(p)


def set_code_block_style(paragraph) -> None:
    for run in paragraph.runs:
        run.font.name = "Courier New"
        run.font.size = Pt(9)
    paragraph.paragraph_format.left_indent = Pt(18)
    paragraph.paragraph_format.space_before = Pt(6)
    paragraph.paragraph_format.space_after = Pt(6)


def extract_pre_text(pre: Tag) -> str:
    return pre.get_text().strip("\n")


def is_image_placeholder_div(div: Tag) -> bool:
    classes = div.get("class") or []
    return "hero-img-wrap" in classes or "img-block" in classes


def add_image_placeholder(doc: Document) -> None:
    p = doc.add_paragraph(IMAGE_PLACEHOLDER)
    p.alignment = WD_PARAGRAPH_ALIGNMENT.CENTER
    p.paragraph_format.space_after = Pt(12)
    p.paragraph_format.space_before = Pt(12)


def process_compare(doc: Document, div: Tag) -> None:
    for card in div.find_all("div", class_=lambda c: c and "compare-card" in c):
        label = card.find(class_="compare-label")
        value = card.find(class_="compare-value")
        if label:
            p = doc.add_paragraph()
            r = p.add_run(label.get_text(" ", strip=True))
            r.bold = True
        if value:
            p2 = doc.add_paragraph()
            for child in value.children:
                add_runs_from_paragraph_content(p2, child)
            normalize_paragraph_whitespace(p2)
        doc.add_paragraph()


def process_html_table(doc: Document, table: Tag) -> None:
    rows = table.find_all("tr")
    if not rows:
        return
    ncols = max(len(tr.find_all(["th", "td"])) for tr in rows)
    if ncols == 0:
        return
    t = doc.add_table(rows=len(rows), cols=ncols)
    for ri, tr in enumerate(rows):
        cells = tr.find_all(["th", "td"])
        header_row = bool(tr.find("th"))
        for ci in range(ncols):
            text = cells[ci].get_text(" ", strip=True) if ci < len(cells) else ""
            t.rows[ri].cells[ci].text = text
        if header_row:
            for ci in range(min(len(cells), ncols)):
                if cells[ci].name == "th":
                    for p in t.rows[ri].cells[ci].paragraphs:
                        for r in p.runs:
                            r.bold = True
    doc.add_paragraph()


def process_checklist(doc: Document, div: Tag) -> None:
    title_el = div.find(class_="checklist-title")
    if title_el:
        p = doc.add_paragraph()
        r = p.add_run(title_el.get_text(strip=True))
        r.bold = True
    for item in div.find_all("div", class_=lambda c: c and "check-item" in c):
        badge_el = item.find("div", class_="badge-required")
        badge = badge_el.get_text(strip=True) if badge_el else ""
        label_wrap = item.find("div", class_="check-label")
        p = doc.add_paragraph(style="List Bullet")
        if label_wrap:
            for child in label_wrap.children:
                add_runs_from_paragraph_content(p, child)
        if badge:
            p.add_run(f" [{badge}]")
        normalize_paragraph_whitespace(p)


def process_step_card(doc: Document, card: Tag) -> None:
    badge = card.find(class_="step-badge")
    title_el = card.find(class_="step-title")
    badge_txt = badge.get_text(" ", strip=True) if badge else ""
    title_txt = title_el.get_text(" ", strip=True) if title_el else ""
    if badge_txt or title_txt:
        combined = " ".join(x for x in (badge_txt, title_txt) if x).strip()
        doc.add_heading(combined, level=2)

    for block in card.children:
        if not isinstance(block, Tag):
            continue
        if block.get("class") and "step-badge" in block.get("class", []):
            continue
        if block.get("class") and "step-title" in block.get("class", []):
            continue
        process_block(doc, block)


def process_prereqs(doc: Document, div: Tag) -> None:
    cards = div.find_all("div", class_="prereq-card")
    if not cards:
        return
    n = min(len(cards), 6)
    table = doc.add_table(rows=1, cols=n)
    for i in range(n):
        card = cards[i]
        t = card.find(class_="prereq-title")
        v = card.find(class_="prereq-val")
        table.rows[0].cells[i].text = (
            f"{t.get_text(strip=True) if t else ''}\n{v.get_text(strip=True) if v else ''}"
        )


def process_flow(doc: Document, div: Tag) -> None:
    title_el = div.find(class_="flow-title")
    if title_el:
        p = doc.add_paragraph()
        r = p.add_run(title_el.get_text(strip=True))
        r.bold = True
    steps = div.find_all(class_="flow-step")
    if steps:
        parts = [s.get_text(" ", strip=True) for s in steps]
        doc.add_paragraph(" → ".join(parts))


def process_callout(doc: Document, div: Tag) -> None:
    icon = div.find(class_="callout-icon")
    body = div.find(class_="callout-body")
    label = icon.get_text(strip=True) if icon else ""
    p = doc.add_paragraph()
    if label:
        p.add_run(f"{label} ")
    if body:
        for child in body.children:
            add_runs_from_paragraph_content(p, child)
    normalize_paragraph_whitespace(p)
    p.paragraph_format.left_indent = Pt(12)
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after = Pt(6)


def process_block(doc: Document, el: Tag) -> None:
    if el.name == "p":
        add_paragraph_from_tag(doc, el)
        return
    if el.name == "h3":
        doc.add_heading(el.get_text(" ", strip=True), level=3)
        return
    if el.name == "a":
        href = (el.get("href") or "").strip()
        para = doc.add_paragraph()
        if href:
            add_hyperlink(para, el.get_text(" ", strip=True), href)
        else:
            para.add_run(el.get_text(" ", strip=True))
        return
    if el.name == "pre":
        text = extract_pre_text(el).rstrip() + "\n"
        p = doc.add_paragraph(text.rstrip("\n"))
        set_code_block_style(p)
        return
    if el.name == "table":
        process_html_table(doc, el)
        return
    if el.name in ("ul", "ol"):
        numbered = el.name == "ol"
        style_name = "List Number" if numbered else "List Bullet"
        for li in el.find_all("li", recursive=False):
            p = doc.add_paragraph(style=style_name)
            for child in li.children:
                add_runs_from_paragraph_content(p, child)
            normalize_paragraph_whitespace(p)
        return
    if el.name == "div":
        classes = el.get("class") or []
        if is_image_placeholder_div(el):
            add_image_placeholder(doc)
            return
        if "prereqs" in classes:
            process_prereqs(doc, el)
            return
        if "flow" in classes:
            process_flow(doc, el)
            return
        if "callout" in classes:
            process_callout(doc, el)
            return
        if "step-card" in classes:
            process_step_card(doc, el)
            return
        if "compare" in classes:
            process_compare(doc, el)
            return
        if "checklist" in classes:
            process_checklist(doc, el)
            return
        for child in el.children:
            if isinstance(child, Tag):
                process_block(doc, child)
        return


def build_doc(html_path: Path, out_path: Path) -> None:
    html = html_path.read_text(encoding="utf-8")
    soup = BeautifulSoup(html, "lxml")
    page = soup.select_one(".page") or soup.body
    if not page:
        sys.exit("No .page or body found")

    doc = Document()
    style = doc.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(11)

    header = page.select_one(".post-header")
    if header:
        bc = header.select_one(".breadcrumb")
        if bc:
            doc.add_paragraph(" ".join(bc.stripped_strings))

        tags = header.select(".tag-row .tag")
        if tags:
            doc.add_paragraph("Tags: " + ", ".join(t.get_text(strip=True) for t in tags))

        h1 = header.find("h1")
        if h1:
            title = h1.get_text(" ", strip=True)
            title = re.sub(r"\s+", " ", title)
            doc.add_heading(title, level=1)

        sub = header.select_one(".post-subtitle")
        if sub:
            add_paragraph_from_tag(doc, sub)

        meta = header.select_one(".meta-row")
        if meta:
            name = meta.select_one(".meta-name")
            date = meta.select_one(".meta-date")
            bits = [x.get_text(strip=True) for x in (name, date) if x]
            if bits:
                doc.add_paragraph(" · ".join(bits))

    hero = page.select_one(".hero-img-wrap")
    if hero:
        add_image_placeholder(doc)

    content = page.select_one(".content")
    if content:
        for child in content.children:
            if not isinstance(child, Tag):
                continue
            if child.name == "hr":
                doc.add_paragraph("—" * 40)
                continue
            if child.name == "h2":
                doc.add_heading(child.get_text(" ", strip=True), level=2)
                continue
            process_block(doc, child)

    footer = page.select_one(".post-footer")
    if footer:
        doc.add_paragraph()
        doc.add_paragraph("—" * 40)
        h3 = footer.find("h3")
        if h3:
            doc.add_heading(h3.get_text(" ", strip=True), level=3)
        for p in footer.find_all("p", recursive=False):
            add_paragraph_from_tag(doc, p)
        for a in footer.select(".btn-group a"):
            href = a.get("href", "")
            label = a.get_text(" ", strip=True)
            para = doc.add_paragraph()
            if href:
                add_hyperlink(para, label, href)
            else:
                para.add_run(label)

    doc.save(out_path)
    print(f"Wrote {out_path}")


def main() -> None:
    ap = argparse.ArgumentParser(description="NitroStack tutorial HTML to DOCX")
    ap.add_argument("html", type=Path, help="Input HTML path")
    ap.add_argument(
        "-o",
        "--output",
        type=Path,
        default=None,
        help="Output .docx path (default: same basename as HTML)",
    )
    args = ap.parse_args()
    html_path = args.html.resolve()
    if not html_path.is_file():
        sys.exit(f"Not found: {html_path}")
    out = args.output or html_path.with_suffix(".docx")
    build_doc(html_path, out.resolve())


if __name__ == "__main__":
    main()
