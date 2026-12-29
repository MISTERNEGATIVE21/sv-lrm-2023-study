#!/usr/bin/env python3
"""Bundle wiki markdown articles, LRM catalog, and .ua/knowledge-graph.json for the Vite app."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WIKI = ROOT / "wiki"
OUT = ROOT / "src" / "data" / "generated"
OUT.mkdir(parents=True, exist_ok=True)

def parse_frontmatter(text: str):
    if not text.startswith("---\n"):
        return {}, text
    end = text.find("\n---\n", 4)
    if end == -1:
        return {}, text
    raw_fm = text[4:end]
    body = text[end + 5:].strip()
    meta = {}
    for line in raw_fm.splitlines():
        if ":" not in line:
            continue
        k, v = line.split(":", 1)
        k = k.strip()
        v = v.strip()
        if v.startswith("[") and v.endswith("]"):
            meta[k] = [x.strip().strip('"').strip("'") for x in v[1:-1].split(",") if x.strip()]
        else:
            meta[k] = v.strip('"').strip("'")
    return meta, body

articles = {}
backlinks = {}

for md_file in sorted(WIKI.rglob("*.md")):
    rel = md_file.relative_to(WIKI).as_posix()
    if rel in {"index.md", "log.md"}:
        continue
    slug = md_file.stem
    raw = md_file.read_text(encoding="utf-8")
    meta, body = parse_frontmatter(raw)
    links = sorted(set(re.findall(r"\[\[([^\]]+)\]\]", body)))
    articles[slug] = {
        "slug": slug,
        "filePath": rel,
        "title": meta.get("title", slug),
        "category": meta.get("category", "General"),
        "tags": meta.get("tags", []),
        "complexity": meta.get("complexity", "simple"),
        "importance": meta.get("importance", "Core"),
        "clause": meta.get("clause", ""),
        "pages": meta.get("pages", ""),
        "links": links,
        "content": body,
    }
    for tgt in links:
        backlinks.setdefault(tgt, [])
        if slug not in backlinks[tgt]:
            backlinks[tgt].append(slug)

for slug, art in articles.items():
    art["backlinks"] = sorted(backlinks.get(slug, []))

(OUT / "wiki-articles.json").write_text(json.dumps(articles, indent=2), encoding="utf-8")

catalog = (ROOT / "data" / "lrm-2023-catalog.json").read_text(encoding="utf-8")
(OUT / "lrm-catalog.json").write_text(catalog, encoding="utf-8")

graph = (ROOT / ".ua" / "knowledge-graph.json").read_text(encoding="utf-8")
(OUT / "knowledge-graph.json").write_text(graph, encoding="utf-8")

print(f"Synced {len(articles)} wiki articles, catalog, and knowledge-graph.json -> {OUT}")
