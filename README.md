# SV LRM 2023 Studio — IEEE Std 1800™-2023

An interactive **SystemVerilog (IEEE Std 1800-2023)** study repository combining:

- **Karpathy-pattern LLM Study Wiki (`wiki/`)** — 68 linked Markdown guides (all 41 clauses, 17 annexes, and 10 flagship deep dives) with **357 wikilinks and 0 unresolved references**.
- **Understand-Anything Knowledge Graph (`.ua/knowledge-graph.json`)** — Built via `/understand-knowledge` with **101 nodes** (68 articles, 11 topics, 17 entities, 5 claims), **423 edges**, **11 layers**, and an **11-step guided tour**.
- **Beautiful shadcn/ui Study Studio (`src/`)** — React 19 + TypeScript + Vite + Tailwind CSS v4 + Radix/shadcn primitives with light & dark mode, `⌘K` global search, syntax-highlighted SystemVerilog snippets, Clause 4 Event Queue simulator, 3D flashcards & quiz, and all **248 exact Annex B reserved keywords**.

## Local PDF Note (Copyright)

The copyrighted standard PDF (`raw/1800-2023.pdf`) is **gitignored** so you can keep a clean, shareable study repo while maintaining your licensed local copy linked from `~/Downloads/1800-2023.pdf`.

## Quick Start

```bash
npm install
npm run sync-data   # Bundles wiki/, data/, and .ua/knowledge-graph.json into src/data/generated/
npm run dev         # Starts the study studio at http://localhost:5173
```

Production build:

```bash
npm run build
```

## Regenerating the Wiki & Knowledge Graph

```bash
# 1. Rebuild catalog & wiki (after updating source extraction inputs)
python3 scripts/build_lrm_data_and_wiki.py

# 2. Rebuild /understand-knowledge graph
#    Run /understand-knowledge wiki/ inside your agent harness

# 3. Sync generated JSON into the shadcn/ui app
npm run sync-data && npm run build
```

## Verified IEEE 1800-2017 → 1800-2023 Highlights

Verified directly against your downloaded `1800-2017.pdf` and `1800-2023.pdf`:

- **Triple-quoted multiline strings** (`"""..."""`, Clause 5.9 / Syntax 5-3)
- **`:final`, `:initial`, `:extends`** class & method specifiers (Clause 8)
- **`std::weak_reference#(T)`** (Clause 8.30 & Annex G.7)
- **Typed parameter restrictions**: `type enum`, `type struct`, `type union`, `type class`, `type interface class` (Clause 6.20.3)
- **Array `map()` method** with `.index` access (Clause 7.12.5)
- **Inline random variable control & `randomize(null)`** checker mode (Clause 18.11)
- **Zero new reserved keywords** in Annex B Table B.1 (248 total in both 2017 and 2023)

## Directory Structure

```text
sv-lrm-2023-study/
├── AGENTS.md                 # Karpathy wiki schema
├── raw/                      # Local symlink to 1800-2023.pdf (gitignored)
├── wiki/                     # 68 linked markdown study guides + index.md + log.md
│   ├── clauses/              # clause-01.md .. clause-41.md
│   └── annexes/              # annex-a.md .. annex-q.md
├── .ua/                      # /understand-knowledge output (knowledge-graph.json, meta.json)
├── data/                     # lrm-2023-catalog.json (58 entries, 620 subsections, 248 keywords)
├── scripts/                  # Data builder & app sync scripts
└── src/                      # React + TypeScript + Tailwind v4 + shadcn/ui studio
```
