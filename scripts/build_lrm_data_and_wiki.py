#!/usr/bin/env python3
"""Generate structured LRM 2023 catalog + Karpathy study wiki from extracted PDF data."""

import json
import re
from pathlib import Path
from datetime import datetime, timezone

ROOT = Path("/home/mister/sv-lrm-2023-study")
WIKI = ROOT / "wiki"
CLAUSES_DIR = WIKI / "clauses"
ANNEXES_DIR = WIKI / "annexes"
DATA_DIR = ROOT / "data"

for d in (CLAUSES_DIR, ANNEXES_DIR, DATA_DIR):
    d.mkdir(parents=True, exist_ok=True)

toc = json.loads(Path("/tmp/lrm_2023_toc.json").read_text())
keywords = json.loads(Path("/tmp/lrm_2023_keywords.json").read_text())
full_text = Path("/tmp/lrm_2023_full.txt").read_text()

# Split full text by form-feed page separator (0-indexed -> printed page = idx)
pages = full_text.split("\f")

def extract_clause_excerpt(start_page: int, end_page: int, max_chars: int = 900) -> str:
    """Pull clean readable intro paragraphs from a clause's first 2 printed pages."""
    buf = []
    # Printed page N is PDF page N+1 (1-indexed), so pages[N] in 0-indexed list
    for p in range(start_page, min(start_page + 2, end_page + 1, len(pages))):
        txt = pages[p]
        for line in txt.splitlines():
            s = line.strip()
            if not s:
                continue
            if any(x in s for x in [
                "IEEE Std 1800-2023",
                "Copyright ©",
                "Authorized licensed use",
                "Downloaded on October",
                "Unified Hardware Design, Specification",
            ]):
                continue
            if re.match(r"^\d+$", s):
                continue
            # Skip BNF/syntax clutter lines
            if "::=" in s or s.startswith("Syntax ") or s.startswith("Figure ") or s.startswith("Table "):
                continue
            if len(s) < 25 and not s.endswith("."):
                continue
            buf.append(s)
    joined = " ".join(buf)
    # Remove redundant whitespace and hyphenation artifacts
    joined = re.sub(r"\s+", " ", joined).strip()
    if len(joined) > max_chars:
        cut = joined.rfind(".", 0, max_chars)
        joined = joined[: cut + 1] if cut > 200 else joined[:max_chars] + "..."
    return joined

# Compute page ranges (end_page = next entry's start_page - 1)
for i, c in enumerate(toc):
    if i + 1 < len(toc):
        c["endPage"] = max(c["page"], toc[i + 1]["page"] - 1)
    else:
        c["endPage"] = 1354
    c["pageCount"] = c["endPage"] - c["page"] + 1
    c["slug"] = (
        f"clause-{int(c['number']):02d}"
        if c["kind"] == "clause"
        else f"annex-{c['number'].split()[1].lower()}"
    )

# Study metadata & rich cross-links for clauses
CLAUSE_META = {
    "1": ("foundations", "Core", "simple", ["clause-02", "clause-03", "annex-a", "annex-b", "whats-new-2023"], "Establishes scope, purpose, BNF notation, color conventions, and deprecated clause pointers for IEEE Std 1800-2023."),
    "2": ("foundations", "Reference", "simple", ["clause-01", "annex-q"], "Lists normative IEEE and international standards required to interpret SystemVerilog-2023."),
    "3": ("foundations", "Core", "moderate", ["clause-04", "clause-23", "clause-24", "clause-25", "clause-26", "rtl-best-practices"], "Introduces modules, programs, interfaces, checkers, packages, compilation units, namespaces, and timeunits/precision."),
    "4": ("foundations", "Essential", "complex", ["clause-03", "clause-09", "clause-10", "clause-14", "clause-16", "clause-24", "scheduling-regions"], "Defines the stratified event queue across Active, Inactive, NBA, Observed, Reactive, Re-Inactive, Re-NBA, and Postponed regions."),
    "5": ("foundations", "Core", "simple", ["clause-06", "clause-22", "annex-b", "whats-new-2023"], "Covers lexical tokens, comments, numbers, identifiers, attributes, and the new 2023 triple-quoted multiline string literals (`\"\"\"...\"\"\"`)."),
    "6": ("types-and-oop", "Essential", "complex", ["clause-05", "clause-07", "clause-10", "clause-11", "data-types-guide", "whats-new-2023"], "Specifies 2-state vs 4-state types, nets vs variables, enums, typedefs, nettypes, parameter type restrictions (2023), and casting."),
    "7": ("types-and-oop", "Essential", "complex", ["clause-06", "clause-08", "clause-11", "data-types-guide", "whats-new-2023"], "Covers packed/unpacked structs, unions, fixed/dynamic/associative arrays, queues, array manipulation methods including 2023 `map()`."),
    "8": ("types-and-oop", "Essential", "complex", ["clause-07", "clause-13", "clause-18", "oop-and-classes", "whats-new-2023", "annex-g"], "Full OOP specification: classes, inheritance, polymorphism, interface classes, `:final`/`:initial`/`:extends` (2023), and `std::weak_reference` (Clause 8.30)."),
    "9": ("procedural-rtl", "Essential", "moderate", ["clause-04", "clause-10", "clause-12", "clause-15", "rtl-best-practices", "ipc-and-dpi"], "Defines `initial`, `always`, `always_comb`, `always_ff`, `always_latch`, `final`, `fork...join/join_any/join_none`, and `std::process` control."),
    "10": ("procedural-rtl", "Essential", "moderate", ["clause-04", "clause-06", "clause-11", "scheduling-regions", "rtl-best-practices"], "Covers continuous assignments, procedural blocking (`=`) vs nonblocking (`<=`), procedural continuous assign, and assignment patterns."),
    "11": ("procedural-rtl", "Essential", "complex", ["clause-06", "clause-07", "clause-10", "data-types-guide"], "Defines operators, precedence, bit-length and signedness rules, streaming operators (`{<<{}}`, `{>>{}}`), and `inside`/wildcard equality."),
    "12": ("procedural-rtl", "Core", "moderate", ["clause-09", "clause-11", "rtl-best-practices"], "Covers `if/else`, `case/casez/casex`, `unique`/`unique0`/`priority` qualifiers, loops (`for`, `foreach`, `while`, `do-while`, `repeat`), and jumps."),
    "13": ("procedural-rtl", "Core", "moderate", ["clause-08", "clause-09", "clause-35", "ipc-and-dpi"], "Defines tasks, functions, automatic vs static lifetimes, pass-by-value/ref/const ref, default arguments, and `void` functions."),
    "14": ("verification", "Essential", "complex", ["clause-04", "clause-16", "clause-24", "clause-25", "interfaces-clocking", "scheduling-regions"], "Specifies clocking blocks, input/output skews, clocking drives (`<=`), default clocking, and race-free testbench synchronization."),
    "15": ("verification", "Core", "moderate", ["clause-09", "clause-14", "annex-g", "ipc-and-dpi"], "Defines interprocess synchronization using `std::semaphore`, `std::mailbox`, named `event`s (`->`, `->>`), and `wait_order`."),
    "16": ("verification", "Essential", "complex", ["clause-04", "clause-14", "clause-17", "clause-39", "annex-f", "assertions-sva"], "Deep specification of immediate, deferred, and concurrent SystemVerilog Assertions (SVA): sequences, properties, operators, and `bind`."),
    "17": ("verification", "Advanced", "complex", ["clause-16", "clause-03", "assertions-sva"], "Defines `checker` constructs for encapsulating assertions, free variables, formal verification modeling, and reusable verification IP."),
    "18": ("verification", "Essential", "complex", ["clause-08", "clause-19", "annex-g", "constrained-random", "whats-new-2023"], "Constrained random value generation: `rand`/`randc`, `constraint`, `soft`, `unique`, `dist`, `solve...before`, inline constraints, and `randomize(null)`."),
    "19": ("verification", "Essential", "complex", ["clause-08", "clause-18", "clause-40", "functional-coverage"], "Functional coverage modeling: `covergroup`, `coverpoint`, bins (`bins`, `illegal_bins`, `ignore_bins`, `wildcard`), `cross`, options, and class-embedded covergroups."),
    "20": ("system-io", "Core", "moderate", ["clause-21", "clause-22", "annex-d"], "Utility system tasks/functions: simulation control, timescale, conversion, math, bit-vector, severity (`$fatal`/`$error`/`$warning`/`$info`), and assertion control."),
    "21": ("system-io", "Core", "moderate", ["clause-20", "clause-05"], "I/O system tasks: `$display`/`$write`/`$strobe`/`$monitor`, file descriptors (`$fopen`/`$fclose`), `$readmemh`/`$readmemb`, and VCD dumping."),
    "22": ("system-io", "Core", "moderate", ["clause-05", "clause-03", "clause-26"], "Compiler directives: `` `define ``, `` `include ``, `` `ifdef ``, `` `timescale ``, `` `default_nettype ``, `` `pragma ``, and `` `resetall ``."),
    "23": ("hierarchy-design", "Essential", "complex", ["clause-03", "clause-25", "clause-26", "clause-27", "clause-33", "rtl-best-practices"], "Modules, port connection styles (`.*`, `.name`), parameters vs localparams, `bind`, hierarchical names, and elaboration rules."),
    "24": ("hierarchy-design", "Core", "moderate", ["clause-04", "clause-14", "clause-25", "scheduling-regions", "interfaces-clocking"], "Program blocks, Reactive region execution semantics, `$exit`, and anonymous programs."),
    "25": ("hierarchy-design", "Essential", "complex", ["clause-14", "clause-23", "clause-24", "interfaces-clocking"], "Interfaces, `modport` declarations, tasks/functions in interfaces, parameterized interfaces, and `virtual interface` handles."),
    "26": ("hierarchy-design", "Essential", "moderate", ["clause-03", "clause-08", "clause-23", "annex-g", "rtl-best-practices"], "Packages, wildcard vs explicit imports, search order rules, `export`, package headers, and the built-in `std` package."),
    "27": ("hierarchy-design", "Core", "moderate", ["clause-23", "rtl-best-practices"], "Generate constructs: `genvar`, loop generates, conditional `if`/`case` generates, and hierarchical naming of generate blocks."),
    "28": ("gate-timing", "Reference", "complex", ["clause-29", "clause-30"], "Gate-level primitives (`and`, `or`, `bufif1`, etc.), MOS/CMOS switches, logic strengths, and gate/net delays."),
    "29": ("gate-timing", "Reference", "moderate", ["clause-28"], "User-defined primitives (UDPs): combinational, level-sensitive, and edge-sensitive state tables."),
    "30": ("gate-timing", "Reference", "complex", ["clause-31", "clause-32"], "Specify blocks, module path declarations (`specparam`, `=>`, `*>`) and pulse filtering behavior."),
    "31": ("gate-timing", "Reference", "complex", ["clause-30", "clause-32"], "Timing checks: `$setup`, `$hold`, `$setuphold`, `$recovery`, `$removal`, `$width`, `$period`, notifiers, and conditioned events."),
    "32": ("gate-timing", "Reference", "moderate", ["clause-30", "clause-31"], "Standard Delay Format (SDF) backannotation mapping for timing simulation."),
    "33": ("hierarchy-design", "Reference", "moderate", ["clause-03", "clause-23"], "Design configurations (`config`, `design`, `liblist`, `instance`, `cell`) for binding alternate module implementations."),
    "34": ("hierarchy-design", "Reference", "moderate", ["annex-o"], "Protected envelopes (`pragma protect`) for IP encryption, decryption, and licensing."),
    "35": ("apis-pli", "Core", "complex", ["annex-h", "annex-i", "annex-j", "clause-13", "ipc-and-dpi"], "Direct Programming Interface (DPI-C): `import \"DPI-C\"` and `export \"DPI-C\"`, pure/context calls, and C type mappings."),
    "36": ("apis-pli", "Reference", "moderate", ["clause-37", "clause-38", "annex-k", "annex-m"], "Programming Language Interface (PLI/VPI) architecture, callbacks, and tool integration overview."),
    "37": ("apis-pli", "Reference", "complex", ["clause-36", "clause-38", "annex-m", "whats-new-2023"], "VPI object model diagrams including 2023 updates for nettype declarations, generic interconnect, and concurrent assertions."),
    "38": ("apis-pli", "Reference", "complex", ["clause-36", "clause-37", "annex-k", "annex-m"], "Reference definitions for all standard `vpi_*` routines for inspecting and controlling simulation objects."),
    "39": ("apis-pli", "Reference", "moderate", ["clause-16", "clause-36"], "Assertion API for registering callbacks and inspecting SVA state from C tools."),
    "40": ("apis-pli", "Reference", "moderate", ["clause-19", "clause-36"], "Code coverage control and query API for EDA coverage tooling."),
    "41": ("apis-pli", "Reference", "simple", ["clause-36"], "Data read API placeholder/deprecated reference retained for standard continuity."),
}

ANNEX_META = {
    "annex-a": ("annexes", "Essential", "complex", ["clause-01", "clause-05", "annex-b"], "Complete normative Backus-Naur Form (BNF) grammar for IEEE Std 1800-2023."),
    "annex-b": ("annexes", "Essential", "simple", ["clause-05", "annex-a"], "Exact normative table of all 248 reserved SystemVerilog keywords."),
    "annex-c": ("annexes", "Core", "simple", ["clause-01", "whats-new-2023"], "Deprecated constructs (e.g., `defparam`, legacy SV3.1a DPI access) and migration advice."),
    "annex-d": ("annexes", "Reference", "simple", ["clause-20"], "Optional legacy system tasks and functions."),
    "annex-e": ("annexes", "Reference", "simple", ["clause-22"], "Optional legacy compiler directives."),
    "annex-f": ("annexes", "Advanced", "complex", ["clause-16", "assertions-sva"], "Mathematical formal semantics of concurrent assertions and rewriting algorithms."),
    "annex-g": ("annexes", "Essential", "moderate", ["clause-08", "clause-09", "clause-15", "clause-18", "clause-26", "whats-new-2023"], "Built-in `std` package prototypes: `semaphore`, `mailbox`, `randomize`, `process` (`:final`), and 2023 `weak_reference`."),
    "annex-h": ("annexes", "Core", "complex", ["clause-35", "annex-i", "ipc-and-dpi"], "Normative DPI C-layer specification, open arrays, logic vectors, and portability rules."),
    "annex-i": ("annexes", "Reference", "moderate", ["clause-35", "annex-h"], "Full `svdpi.h` C header file definition."),
    "annex-j": ("annexes", "Reference", "simple", ["clause-35"], "Conventions for linking/loading foreign object code."),
    "annex-k": ("annexes", "Reference", "moderate", ["clause-36", "clause-38"], "Full `vpi_user.h` C header file definition."),
    "annex-l": ("annexes", "Reference", "simple", ["clause-36"], "Full `vpi_compatibility.h` compatibility header."),
    "annex-m": ("annexes", "Reference", "moderate", ["clause-37", "clause-38"], "Full `sv_vpi_user.h` SystemVerilog VPI extensions header."),
    "annex-n": ("annexes", "Reference", "moderate", ["clause-18", "clause-20"], "Algorithms for probabilistic distribution functions (`$dist_*`)."),
    "annex-o": ("annexes", "Reference", "moderate", ["clause-34"], "Informative IP encryption/decryption envelope flow."),
    "annex-p": ("annexes", "Core", "simple", ["clause-01", "data-types-guide"], "Glossary of normative SystemVerilog terminology."),
    "annex-q": ("annexes", "Reference", "simple", ["clause-02"], "Informative bibliography and related standards."),
}

CATEGORY_LABELS = {
    "foundations": "Foundations & Scheduling",
    "types-and-oop": "Data Types, Aggregates & OOP",
    "procedural-rtl": "Procedural RTL & Expressions",
    "hierarchy-design": "Hierarchy, Interfaces & Packages",
    "verification": "Verification (SVA, CRV & Coverage)",
    "system-io": "System Tasks, I/O & Directives",
    "gate-timing": "Gate-Level, UDPs & Timing",
    "apis-pli": "Foreign APIs (DPI-C & VPI)",
    "annexes": "Normative & Informative Annexes",
}

def categorize_keyword(kw: str) -> str:
    if kw in {"module", "endmodule", "program", "endprogram", "interface", "endinterface", "package", "endpackage", "checker", "endchecker", "config", "endconfig", "primitive", "endprimitive", "generate", "endgenerate", "genvar", "modport", "import", "export", "extern", "bind", "cell", "design", "instance", "liblist", "library", "incdir", "include", "use", "macromodule"}:
        return "Design Units & Hierarchy"
    if kw in {"bit", "byte", "shortint", "int", "longint", "integer", "logic", "reg", "time", "shortreal", "real", "realtime", "string", "chandle", "void", "event", "enum", "struct", "union", "packed", "tagged", "typedef", "type", "signed", "unsigned", "const", "var", "wire", "tri", "tri0", "tri1", "triand", "trior", "trireg", "wand", "wor", "uwire", "supply0", "supply1", "interconnect", "nettype", "parameter", "localparam", "specparam", "defparam", "scalared", "vectored"}:
        return "Data Types & Nets"
    if kw in {"class", "endclass", "extends", "implements", "virtual", "pure", "super", "this", "new", "local", "protected", "static", "automatic", "context", "ref"}:
        return "Classes & OOP"
    if kw in {"initial", "final", "always", "always_comb", "always_ff", "always_latch", "begin", "end", "fork", "join", "join_any", "join_none", "if", "else", "iff", "case", "casex", "casez", "endcase", "default", "unique", "unique0", "priority", "for", "foreach", "while", "do", "repeat", "forever", "break", "continue", "return", "disable", "wait", "wait_order", "assign", "deassign", "force", "release", "alias", "function", "endfunction", "task", "endtask", "input", "output", "inout"}:
        return "Procedural & Control Flow"
    if kw in {"assert", "assume", "cover", "restrict", "expect", "property", "endproperty", "sequence", "endsequence", "accept_on", "reject_on", "sync_accept_on", "sync_reject_on", "implies", "until", "until_with", "s_until", "s_until_with", "eventually", "s_eventually", "nexttime", "s_nexttime", "always", "s_always", "throughout", "within", "intersect", "first_match", "strong", "weak", "global", "clocking", "endclocking", "posedge", "negedge", "edge", "before", "let"}:
        return "Assertions & Clocking"
    if kw in {"rand", "randc", "randcase", "randsequence", "constraint", "solve", "soft", "dist", "inside", "covergroup", "endgroup", "coverpoint", "cross", "bins", "binsof", "ignore_bins", "illegal_bins", "wildcard", "with", "matches", "tagged", "option", "type_option"}:
        return "Randomization & Coverage"
    if kw in {"and", "nand", "or", "nor", "xor", "xnor", "not", "buf", "bufif0", "bufif1", "notif0", "notif1", "cmos", "rcmos", "nmos", "rnmos", "pmos", "rpmos", "tran", "rtran", "tranif0", "tranif1", "rtranif0", "rtranif1", "pullup", "pulldown", "strong0", "strong1", "pull0", "pull1", "weak0", "weak1", "highz0", "highz1", "small", "medium", "large", "table", "endtable", "specify", "endspecify", "ifnone", "noshowcancelled", "pulsestyle_ondetect", "pulsestyle_onevent", "showcancelled"}:
        return "Gates, Switches & Timing"
    return "Misc & Specifiers"

# 1. Enrich catalog entries and write clause/annex wiki markdown files
catalog_entries = []
for c in toc:
    slug = c["slug"]
    if c["kind"] == "clause":
        cat, importance, complexity, links, curated = CLAUSE_META[c["number"]]
        out_path = CLAUSES_DIR / f"{slug}.md"
    else:
        cat, importance, complexity, links, curated = ANNEX_META[slug]
        out_path = ANNEXES_DIR / f"{slug}.md"

    excerpt = extract_clause_excerpt(c["page"], c["endPage"], max_chars=750)
    c_out = {
        "id": slug,
        "kind": c["kind"],
        "number": c["number"],
        "title": c["title"],
        "part": c["part"],
        "status": c.get("status", "normative"),
        "category": cat,
        "categoryLabel": CATEGORY_LABELS[cat],
        "importance": importance,
        "complexity": complexity,
        "page": c["page"],
        "endPage": c["endPage"],
        "pageCount": c["pageCount"],
        "summary": curated,
        "pdfExcerpt": excerpt,
        "relatedLinks": links,
        "subsections": c["subsections"],
    }
    catalog_entries.append(c_out)

    # Render markdown file
    label = f"Clause {c['number']}" if c["kind"] == "clause" else c["number"]
    sub_rows = "\n".join(
        f"| `{s['number']}` | {s['title']} | p. {s['page']} |"
        for s in c["subsections"]
    )
    if not sub_rows:
        sub_rows = f"| `{c['number']}` | {c['title']} | p. {c['page']} |"

    wikilink_line = " · ".join(f"[[{lk}]]" for lk in links)
    yaml_tags = f"{c['kind']}, {cat}, {importance.lower()}, ieee-1800-2023"
    md = f"""---
title: "{label} — {c['title']}"
category: "{CATEGORY_LABELS[cat]}"
tags: [{yaml_tags}]
complexity: "{complexity}"
clause: "{c['number']}"
pages: "{c['page']}-{c['endPage']}"
importance: "{importance}"
---

# {label}: {c['title']}

> **Part:** {c['part']} · **Pages:** {c['page']}–{c['endPage']} ({c['pageCount']} pages) · **Priority:** {importance}

## Study Summary

{curated}

## LRM Opening Snapshot

{excerpt if excerpt else "See the full normative specification directly in IEEE Std 1800-2023."}

## Related Study Nodes

{wikilink_line}

## Subsections & Page Map ({len(c['subsections'])} subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
{sub_rows}

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
"""
    out_path.write_text(md, encoding="utf-8")

# 2. Write 10 flagship deep-dive conceptual study guides
DEEP_DIVES = {
    "whats-new-2023": """---
title: "What's New in IEEE Std 1800-2023 vs 1800-2017"
category: "2023 Revision Highlights"
tags: [ieee-1800-2023, delta, revision, essential]
complexity: "moderate"
importance: "Essential"
---

# What's New in IEEE Std 1800-2023 vs 1800-2017

Verified directly against your downloaded `1800-2017.pdf` and `1800-2023.pdf` LRMs. **Good news for tool compatibility:** Annex B reserves the exact same **248 keywords** — no new reserved keywords were introduced in 2023!

## Headline Language Additions

### 1. Triple-Quoted Multiline String Literals (`\"\"\"...\"\"\"`) — [[clause-05]]
Syntax 5-3 adds `triple_quoted_string`, letting you embed newlines and unescaped single double-quotes directly inside string literals (great for UVM banners, SVUnit messages, and DPI/code templates).

```systemverilog
string banner = \"\"\"
  IEEE 1800-2023
  "Zero" backslash escapes needed for quotes or newlines!
\"\"\";
```

### 2. Class & Method Inheritance Specifiers (`:final`, `:initial`, `:extends`) — [[clause-08]]
Compile-time intent specifiers prevent accidental subclassing and catch silent method-signature mismatch bugs (e.g., typoed overrides!).

```systemverilog
class :final TopPacket extends LinkedPacket;
  // Cannot be extended further (just like std::process in Annex G.6)
endclass

class Base;
  virtual function :initial void f1(); endfunction
endclass

class Derived extends Base;
  virtual function :extends :final void f1(); endfunction
endclass
```

### 3. Weak References (`std::weak_reference`) — [[clause-08]], [[annex-g]]
New Clause **8.30** & Annex **G.7** add `class weak_reference #(type class T)` inside the built-in `std` package so caches, observers, and scoreboards can point to objects without preventing automatic garbage collection.

```systemverilog
import std::*;
weak_reference#(my_txn) wr = new(txn_handle);
my_txn live = wr.get(); // returns null if object was collected
```

### 4. Typed Parameter Restrictions — [[clause-06]]
Clause 6 now lets you constrain `parameter type` declarations to specific basic data categories, catching misuse at elaboration time:

```systemverilog
module fifo #(
  parameter type struct T_DATA = my_pkg::pkt_t,
  parameter type enum   T_MODE = my_pkg::mode_e
) ( ... );
```

Supported forms: `type enum`, `type struct`, `type union`, `type class`, and `type interface class`.

### 5. Array `map()` Transformation Method — [[clause-07]]
New array manipulation method (Clause 7.12.5) with functional `with (...)` syntax and `item.index` access:

```systemverilog
int A[] = '{1, 2, 3};
int B[] = '{3, 4, 6};
int C[] = A.map(a) with (a + B[a.index]); // '{4, 6, 9}
```

### 6. Inline Random Variable Control & Verification Refinements — [[clause-18]], [[clause-19]], [[clause-37]]
- Explicit `randomize(null)` checker-mode semantics (Clause 18.11) and tightened inline `with` constraint rules (Clause 18.7).
- Clarified covergroup usage inside classes (Clause 19.4), timescale system tasks (Clause 20.4), severity tasks (Clause 20.10), and VPI models for nettypes, generic interconnects, and concurrent assertions (Clause 37.23, 37.24, 37.50).

## Cross-Links

[[oop-and-classes]] · [[data-types-guide]] · [[constrained-random]] · [[clause-05]] · [[clause-06]] · [[clause-07]] · [[clause-08]] · [[annex-b]] · [[annex-c]] · [[annex-g]]
""",

    "scheduling-regions": """---
title: "Stratified Event Queue & Scheduling Semantics"
category: "Foundations & Scheduling"
tags: [scheduling, race-conditions, nba, reactive, essential]
complexity: "complex"
importance: "Essential"
---

# Stratified Event Queue & Scheduling Semantics

Clause **4** ([[clause-04]]) is the single highest-ROI chapter in the entire LRM for eliminating RTL/testbench race conditions and acing VLSI interviews.

## The Time-Slot Execution Loop

Within a single simulation time slot, SystemVerilog separates **Design Regions** from **Testbench (Reactive) Regions** around the **Observed** assertion evaluation region:

1. **Preponed** — Samples stable pre-edge values used by concurrent assertions ([[assertions-sva]]) and clocking block inputs ([[interfaces-clocking]]).
2. **Active** — Evaluates blocking assignments (`=`), continuous `assign`, RHS of NBA (`<=`), `$display`, and RTL `always_comb`/`always_ff`/`always` blocks.
3. **Inactive** — `#0` explicit zero-delay events (discouraged in RTL; loops back to Active).
4. **NBA (Nonblocking Assign Update)** — Updates LHS of all scheduled `<=` assignments (loops back to Active if triggered).
5. **Observed** — Evaluates concurrent assertion properties ([[clause-16]]).
6. **Reactive** — Runs `program` block processes ([[clause-24]]), assertion action blocks, and clocking block outputs.
7. **Re-Inactive** — `#0` events from Reactive code.
8. **Re-NBA** — Nonblocking assignment updates from Reactive code (loops back to Reactive).
9. **Postponed** — Read-only region for `$strobe`, `$monitor`, and final sampling. No value changes allowed!

## Golden Rules to Avoid Races

- Use **nonblocking (`<=`)** in sequential `always_ff` blocks so RHS reads happen in Active and LHS writes commit cleanly in NBA.
- Use **blocking (`=`)** in combinational `always_comb` / `always_latch` blocks.
- Never mix `=` and `<=` on the same variable.
- Prefer **clocking blocks** ([[clause-14]]) over legacy `program` blocks in modern UVM testbenches for deterministic sampling/driving skews.

## Cross-Links

[[clause-04]] · [[clause-09]] · [[clause-10]] · [[clause-14]] · [[clause-16]] · [[clause-24]] · [[interfaces-clocking]] · [[rtl-best-practices]]
""",

    "data-types-guide": """---
title: "SystemVerilog Data Types & Aggregate Structures"
category: "Data Types, Aggregates & OOP"
tags: [types, arrays, queues, structs, map, essential]
complexity: "complex"
importance: "Essential"
---

# SystemVerilog Data Types & Aggregate Structures

Covers [[clause-06]] and [[clause-07]] — the bedrock of synthesizable RTL modeling and dynamic verification data structures.

## 2-State vs 4-State Types

| Type | States | Width | Signed? | Typical Use |
| --- | --- | --- | --- | --- |
| `logic` | 4-state (`0,1,x,z`) | 1-bit (vectorizable) | Unsigned default | Synthesizable RTL (replaces `reg`) |
| `bit` | 2-state (`0,1`) | 1-bit | Unsigned | Fast TB flags & vectors |
| `byte` / `shortint` / `int` / `longint` | 2-state | 8/16/32/64 | Signed | Loops, counters, TLM packets |
| `integer` / `time` | 4-state | 32 / 64 | Signed / Unsigned | Legacy / simulation time |

> **Gotcha:** Passing an `x` into a 2-state `bit` or `int` silently coerces `x`/`z` to `0` — dangerous when checking reset propagation!

## Packed vs Unpacked Arrays & Dynamic Containers

- **Packed array** (`logic [3:0][7:0] bus`): contiguous bit vector, synthesizable, supports arithmetic and slicing.
- **Unpacked array** (`logic [7:0] mem [0:255]`): element storage, models RAMs/register files.
- **Dynamic array** (`int d[]`): allocated at runtime via `new[N]`; ideal for variable-size packet payloads.
- **Queue** (`int q[$]`): O(1) `push_front`, `push_back`, `pop_front`, `pop_back`; ideal for scoreboards & FIFOs.
- **Associative array** (`int aa[string]`): sparse hash-like storage; ideal for modeling huge address spaces in TB memory models.

## 2023 Highlight: Functional `map()`

In IEEE 1800-2023 ([[whats-new-2023]], Clause 7.12.5):
```systemverilog
int scaled[] = A.map(x) with (x * 2 + x.index);
```

## Cross-Links

[[clause-06]] · [[clause-07]] · [[clause-11]] · [[whats-new-2023]] · [[rtl-best-practices]]
""",

    "oop-and-classes": """---
title: "Object-Oriented Programming & 2023 Class Features"
category: "Data Types, Aggregates & OOP"
tags: [oop, classes, polymorphism, weak_reference, final, essential]
complexity: "complex"
importance: "Essential"
---

# Object-Oriented Programming & 2023 Class Features

Synthesizes [[clause-08]] — essential for UVM, VIP architecture, and modern SystemVerilog verification.

## Core OOP Pillars in SystemVerilog

- **Encapsulation:** default `public`, plus `local` (class only) and `protected` (class + subclasses).
- **Inheritance & Polymorphism:** `virtual function`/`task` enables dynamic dispatch through a base-class handle; `pure virtual` defines abstract contracts; `interface class` + `implements` gives multiple inheritance of APIs.
- **Memory Management:** Automatic garbage collection based on reachability: *strongly reachable*, *weakly reachable* (new in 2023!), and *unreachable*.
- **Parameterized Classes:** `class driver #(parameter type class T = base_txn);` — note that each specialization has its **own separate static members**.

## Shallow vs Deep Copy

- `dst = src;` copies the **handle** (both point to the same object).
- `dst = new src;` performs a **shallow copy** (copies properties, but nested object handles still alias!).
- Write a virtual `copy()` / `clone()` method for a true **deep copy**.

## New in 1800-2023

- **`:final`** seals classes or methods against extension/override.
- **`:initial`** asserts a method introduces a new virtual slot (not accidentally overriding).
- **`:extends`** asserts a method actually overrides a base-class method.
- **`std::weak_reference#(T)`** (Clause 8.30, [[annex-g]]) avoids memory leaks in caches/observers.

## Cross-Links

[[clause-08]] · [[clause-18]] · [[clause-19]] · [[annex-g]] · [[whats-new-2023]] · [[constrained-random]]
""",

    "assertions-sva": """---
title: "SystemVerilog Assertions (SVA) & Checkers"
category: "Verification (SVA, CRV & Coverage)"
tags: [sva, assertions, sequences, properties, formal, essential]
complexity: "complex"
importance: "Essential"
---

# SystemVerilog Assertions (SVA) & Checkers

Synthesizes [[clause-16]], [[clause-17]], and [[annex-f]].

## Immediate vs Deferred vs Concurrent Assertions

- **Immediate (`assert (expr)`)**: Procedural, evaluated instantaneously in the Active region like an `if`.
- **Deferred Immediate (`assert #0` / `assert final`)**: Eliminates combinational glitch false failures by deferring reporting to Observed/Postponed.
- **Concurrent (`assert property (...)`)**: Clock-sampled in the **Preponed** region ([[scheduling-regions]]) and evaluated in **Observed** across multiple cycles.

## High-Value SVA Operators

```systemverilog
// Overlapping (|->): rhs starts same cycle lhs finishes
property p_req_gnt;
  @(posedge clk) disable iff (!rst_n)
  req |-> ##[1:3] gnt;
endproperty

// Non-overlapping (|=>): rhs starts next cycle
// Repetition: a[*3] consecutive, a[->2] goto, a[=2] non-consecutive
// Stability: $rose(sig), $fell(sig), $stable(sig), $past(sig, 1)
assert property (p_req_gnt) else $error("Missing gnt after req");
```

## Binding Checkers Without Touching RTL

Use `bind` ([[clause-23]]) to attach assertion modules or `checker` blocks ([[clause-17]]) to any RTL instance cleanly for both simulation and formal verification.

## Cross-Links

[[clause-16]] · [[clause-17]] · [[clause-04]] · [[clause-23]] · [[annex-f]] · [[scheduling-regions]]
""",

    "constrained-random": """---
title: "Constrained Random Verification (CRV)"
category: "Verification (SVA, CRV & Coverage)"
tags: [crv, constraints, randomize, soft, dist, essential]
complexity: "complex"
importance: "Essential"
---

# Constrained Random Verification (CRV)

Synthesizes [[clause-18]] — the engine behind coverage-driven verification.

## Core Mechanics

- `rand` — uniformly random subject to active constraints.
- `randc` — random-cyclic permutation (hits every legal value once before repeating; **cannot** use `solve...before`!).
- **Lifecycle:** `pre_randomize()` → Constraint Solver → `post_randomize()`.

## Essential Constraint Idioms

```systemverilog
class axi_txn;
  rand bit [3:0] len;
  rand bit [2:0] size;
  rand bit [31:0] addr;

  constraint c_burst {
    soft len inside {[0:15]};
    size dist {0 := 10, 1 := 20, [2:3] :/ 70};
    addr % (1 << size) == 0;
    solve size before addr; // shapes distribution, NOT solution space
  }
endclass
```

## Inline Controls & 2023 Checker Mode

- `txn.randomize() with { local::len == len; };` — use `local::` to disambiguate outer scope variables!
- `txn.randomize(null);` (highlighted in Clause 18.11 of 1800-2023) checks whether current state satisfies all constraints without generating new random values.
- `std::randomize(a, b) with { a < b; };` randomizes non-class variables cleanly.

## Cross-Links

[[clause-18]] · [[clause-08]] · [[clause-19]] · [[functional-coverage]] · [[oop-and-classes]] · [[whats-new-2023]]
""",

    "functional-coverage": """---
title: "Functional Coverage Modeling"
category: "Verification (SVA, CRV & Coverage)"
tags: [coverage, covergroup, coverpoint, cross, bins, essential]
complexity: "complex"
importance: "Essential"
---

# Functional Coverage Modeling

Synthesizes [[clause-19]] — closing the loop on verification completeness.

## Anatomy of a `covergroup`

```systemverilog
covergroup cg_pkt @(posedge clk);
  option.per_instance = 1;
  cp_len : coverpoint len {
    bins small       = {[1:16]};
    bins medium_[]   = {[17:64]};
    bins jumbo       = {[65:255]};
    illegal_bins bad = {0};
  }
  cp_cmd : coverpoint cmd iff (valid);
  cx_cmd_len : cross cp_cmd, cp_len {
    ignore_bins ign = binsof(cp_cmd.NOP);
  }
endgroup
```

## Key Gotchas

- `auto_bin_max` defaults to **64** — wide signals silently bucket ranges unless you declare explicit bins!
- Inside a class (Clause 19.4), an embedded covergroup must be constructed (`cg = new();`) inside the class constructor `new()`.
- Distinguish `option` (per-instance) from `type_option` (aggregate across all instances).

## Cross-Links

[[clause-19]] · [[clause-18]] · [[clause-40]] · [[constrained-random]] · [[oop-and-classes]]
""",

    "interfaces-clocking": """---
title: "Interfaces, Modports & Clocking Blocks"
category: "Hierarchy, Interfaces & Packages"
tags: [interfaces, modport, clocking, virtual-interface, essential]
complexity: "complex"
importance: "Essential"
---

# Interfaces, Modports & Clocking Blocks

Synthesizes [[clause-14]], [[clause-24]], and [[clause-25]] — connecting DUT RTL cleanly to OOP testbenches.

## Interface + Modport + Clocking Block Pattern

```systemverilog
interface bus_if (input logic clk);
  logic       req, gnt;
  logic [7:0] data;

  clocking cb @(posedge clk);
    default input #1step output #0;
    output req, data;
    input  gnt;
  endclocking

  modport DUT (input clk, req, data, output gnt);
  modport TB  (clocking cb);
endinterface
```

- `input #1step` samples in the **Preponed** region — guaranteed race-free against RTL `always_ff` updates!
- Testbench classes cannot instantiate interfaces directly; pass a `virtual bus_if` handle via `uvm_config_db` or constructors.

## Cross-Links

[[clause-14]] · [[clause-24]] · [[clause-25]] · [[clause-04]] · [[scheduling-regions]]
""",

    "ipc-and-dpi": """---
title: "Interprocess Sync, Fork/Join & DPI-C"
category: "Foreign APIs (DPI-C & VPI)"
tags: [ipc, semaphore, mailbox, fork-join, dpi-c, core]
complexity: "moderate"
importance: "Core"
---

# Interprocess Sync, Fork/Join & DPI-C

Synthesizes [[clause-09]], [[clause-15]], [[clause-35]], and [[annex-h]].

## Process Fork Flavors

- `fork ... join` — waits for **all** spawned threads.
- `fork ... join_any` — resumes as soon as the **first** thread completes (common timeout pattern with `disable fork`).
- `fork ... join_none` — spawns background threads immediately without blocking.

> **Classic Trap:** Inside a `for` loop spawning `fork ... join_none`, capture loop variables with `automatic int idx = i;` so every thread doesn't see the final loop value!

## Synchronization Primitives (`std` package, [[annex-g]])

- **`semaphore`**: counting mutex (`get(n)`, `put(n)`, `try_get(n)`).
- **`mailbox #(T)`**: typed FIFO channel between producer/consumer threads (`put`, `get`, `peek`, `try_*`).
- **`event`**: trigger via `->e` (blocking) or `->>e` (nonblocking in NBA); prefer `wait(e.triggered)` over `@e` to avoid same-delta missed-event races.

## DPI-C Fast Foreign Interface ([[clause-35]])

```systemverilog
import "DPI-C" pure function int crc32_calc(input int data);
export "DPI-C" task sv_drive_word;
```

DPI-C lets C/C++ golden reference models plug directly into SystemVerilog with near-zero call overhead — far simpler than legacy VPI ([[clause-36]]).

## Cross-Links

[[clause-09]] · [[clause-13]] · [[clause-15]] · [[clause-35]] · [[annex-g]] · [[annex-h]]
""",

    "rtl-best-practices": """---
title: "Synthesizable RTL Design Guidelines"
category: "Procedural RTL & Expressions"
tags: [rtl, always_comb, always_ff, packages, generate, essential]
complexity: "moderate"
importance: "Essential"
---

# Synthesizable RTL Design Guidelines

Synthesizes [[clause-09]], [[clause-10]], [[clause-12]], [[clause-23]], [[clause-26]], and [[clause-27]] for clean ASIC/FPGA design.

## Core Rules

1. **Use intent-specific procedural blocks:**
   - `always_ff @(posedge clk or negedge rst_n)` for flip-flops (`<=` only).
   - `always_comb` for combinational logic (`=` only; automatically infers sensitivity and runs at time 0!).
   - `always_latch` when intentionally inferring transparent latches.
2. **Replace `defparam` (deprecated in [[annex-c]])** with explicit named parameter overrides `#(.WIDTH(32))`.
3. **Use `typedef enum logic [...]`** for FSM states so waveforms and linters show human-readable names.
4. **Use `package` + `import pkg::*;`** cleanly, and avoid wildcard imports into compilation-unit scope (`$unit`).
5. **Prefer `.*` or explicit `.port(sig)`** connections to prevent silent positional width mismatches.
6. **Be cautious with `unique case` / `priority case`**: mismatches trigger runtime assertions AND synthesis assumptions about don't-care logic!

## Cross-Links

[[clause-03]] · [[clause-09]] · [[clause-10]] · [[clause-12]] · [[clause-23]] · [[clause-26]] · [[clause-27]] · [[annex-c]]
""",
}

for slug, content in DEEP_DIVES.items():
    (WIKI / f"{slug}.md").write_text(content.strip() + "\n", encoding="utf-8")

# 3. Build wiki/index.md organized by clear categories (drives /understand-knowledge layers & tour!)
index_sections = [
    ("2023 Revision Highlights", ["whats-new-2023"]),
    ("Core Deep-Dive Study Guides", [
        "scheduling-regions",
        "data-types-guide",
        "oop-and-classes",
        "rtl-best-practices",
        "interfaces-clocking",
        "assertions-sva",
        "constrained-random",
        "functional-coverage",
        "ipc-and-dpi",
    ]),
]

# Group clauses & annexes by category
by_cat = {k: [] for k in CATEGORY_LABELS}
for e in catalog_entries:
    by_cat[e["category"]].append(e)

lines = [
    "# IEEE Std 1800-2023 (SystemVerilog) Study Wiki",
    "",
    "Master catalog following the Karpathy LLM wiki pattern. Organized into study layers covering all **41 Clauses**, **17 Annexes**, **620 Subsections**, and **248 Reserved Keywords** from IEEE Std 1800-2023.",
    "",
]

for sec_title, slugs in index_sections:
    lines.append(f"## {sec_title}")
    lines.append("")
    for sl in slugs:
        title_line = DEEP_DIVES[sl].splitlines()[1].replace('title: "', "").rstrip('"')
        lines.append(f"- [[{sl}]] — {title_line}")
    lines.append("")

for cat_key, cat_label in CATEGORY_LABELS.items():
    items = by_cat[cat_key]
    if not items:
        continue
    lines.append(f"## {cat_label}")
    lines.append("")
    for e in items:
        lbl = f"Clause {e['number']}" if e["kind"] == "clause" else e["number"]
        lines.append(f"- [[{e['id']}]] — {lbl}: {e['title']} (p. {e['page']}–{e['endPage']})")
    lines.append("")

(WIKI / "index.md").write_text("\n".join(lines), encoding="utf-8")

# 4. Build wiki/log.md
log_md = f"""# Wiki Curation Log

- **{datetime.now(timezone.utc).strftime('%Y-%m-%d')}**: Extracted full Table of Contents (41 clauses, 17 annexes, 620 subsections) and exact 248 reserved keywords from `raw/1800-2023.pdf`.
- **{datetime.now(timezone.utc).strftime('%Y-%m-%d')}**: Verified IEEE 1800-2017 → 1800-2023 deltas directly against `1800-2017.pdf` and `1800-2023.pdf` (triple-quoted strings, `:final`/`:initial`/`:extends`, `std::weak_reference`, typed parameter restrictions, array `map()`, inline random variable control).
- **{datetime.now(timezone.utc).strftime('%Y-%m-%d')}**: Authored 10 deep-dive study guides, 41 clause wiki pages, and 17 annex reference pages with bidirectional `[[wikilink]]` topology.
"""
(WIKI / "log.md").write_text(log_md, encoding="utf-8")

# 5. Build structured JSON catalog for the shadcn study app
keywords_categorized = [
    {"keyword": kw, "category": categorize_keyword(kw)}
    for kw in keywords
]

deltas_2023 = [
    {
        "id": "triple-quoted-strings",
        "title": "Triple-Quoted Multiline String Literals",
        "clause": "5.9 (Syntax 5-3)",
        "impact": "High",
        "summary": "Introduces `\"\"\"...\"\"\"` string literals allowing raw newlines and unescaped double quotes without `\\n` or `\\\"`.",
        "before": 'string msg = "Line 1\\n\\"Quoted\\" line 2";',
        "after": 'string msg = \"\"\"Line 1\n"Quoted" line 2\"\"\";',
        "wikiSlug": "clause-05",
        "pdfHits2017": 0,
        "pdfHits2023": 27,
    },
    {
        "id": "weak-reference",
        "title": "Weak References (std::weak_reference)",
        "clause": "8.30 & Annex G.7",
        "impact": "High",
        "summary": "Adds a GC-friendly parameterized class in the built-in `std` package so caches and observers don't keep dead objects alive.",
        "before": "// Manual cleanup or memory leaks in long TB runs\nmy_obj cache[int];",
        "after": "import std::*;\nweak_reference#(my_obj) cache[int];\ncache[id] = new(obj);\nmy_obj live = cache[id].get(); // null if GC'd",
        "wikiSlug": "clause-08",
        "pdfHits2017": 0,
        "pdfHits2023": 14,
    },
    {
        "id": "class-method-specifiers",
        "title": "Class & Method Specifiers (:final, :initial, :extends)",
        "clause": "8.3 & 8.20",
        "impact": "High",
        "summary": "Explicit compile-time qualifiers prevent unwanted subclassing/overriding and catch accidental method signature mismatches.",
        "before": "class Process;\n  virtual function void run(); endfunction\nendclass",
        "after": "class :final TopPacket extends Packet;\n  virtual function :extends :final void run(); endfunction\nendclass",
        "wikiSlug": "oop-and-classes",
        "pdfHits2017": 0,
        "pdfHits2023": 12,
    },
    {
        "id": "type-param-restrictions",
        "title": "Typed Parameter Restrictions",
        "clause": "6.20.3",
        "impact": "Medium",
        "summary": "Constrains `parameter type` declarations to `enum`, `struct`, `union`, `class`, or `interface class` at elaboration time.",
        "before": "module dut #(parameter type T = int) ();",
        "after": "module dut #(\n  parameter type struct T_PKT = my_pkt_t,\n  parameter type enum   T_ST  = my_state_e,\n  parameter type class  T_TXN = base_txn\n) ();",
        "wikiSlug": "clause-06",
        "pdfHits2017": 3,
        "pdfHits2023": 10,
    },
    {
        "id": "array-map",
        "title": "Functional Array map() Method",
        "clause": "7.12.5",
        "impact": "Medium",
        "summary": "New array manipulation method returning a transformed array via `with (...)` and `.index` access.",
        "before": "foreach (A[i]) C[i] = A[i] + B[i];",
        "after": "C = A.map(a) with (a + B[a.index]);",
        "wikiSlug": "clause-07",
        "pdfHits2017": 0,
        "pdfHits2023": 3,
    },
    {
        "id": "inline-random-control",
        "title": "Inline Random Variable Control & randomize(null)",
        "clause": "18.11",
        "impact": "Medium",
        "summary": "Dedicated clause clarifying inline `randomize(var_list)` selection and `randomize(null)` checker mode that validates constraints without mutating state.",
        "before": "// Had to toggle rand_mode(0) across fields manually",
        "after": "if (!txn.randomize(null)) $error(\"State violates constraints!\");",
        "wikiSlug": "clause-18",
        "pdfHits2017": 0,
        "pdfHits2023": 1,
    },
    {
        "id": "vpi-2023-models",
        "title": "Updated VPI Models & Clarifications",
        "clause": "37.23, 37.24, 37.50",
        "impact": "Low",
        "summary": "Refines VPI object diagrams for nettype declarations, generic interconnects, and concurrent assertions — with zero new reserved keywords in Annex B.",
        "before": "// Partial/ambiguous VPI coverage in 1800-2017",
        "after": "// Explicit VPI diagrams for nettype, interconnect & SVA",
        "wikiSlug": "clause-37",
        "pdfHits2017": 0,
        "pdfHits2023": 3,
    },
]

catalog = {
    "standard": "IEEE Std 1800-2023",
    "title": "SystemVerilog—Unified Hardware Design, Specification, and Verification Language",
    "totalPages": 1354,
    "clauseCount": sum(1 for e in catalog_entries if e["kind"] == "clause"),
    "annexCount": sum(1 for e in catalog_entries if e["kind"] == "annex"),
    "subsectionCount": sum(len(e["subsections"]) for e in catalog_entries),
    "keywordCount": len(keywords_categorized),
    "categories": CATEGORY_LABELS,
    "entries": catalog_entries,
    "keywords": keywords_categorized,
    "deltas2023": deltas_2023,
}

(DATA_DIR / "lrm-2023-catalog.json").write_text(json.dumps(catalog, indent=2), encoding="utf-8")
print(f"Generated {len(catalog_entries)} clause/annex md files, {len(DEEP_DIVES)} deep-dive md files, {len(keywords_categorized)} keywords, {catalog['subsectionCount']} subsections!")