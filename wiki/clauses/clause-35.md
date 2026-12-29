---
title: "Clause 35 — Direct programming interface"
category: "Foreign APIs (DPI-C & VPI)"
tags: [clause, apis-pli, core, ieee-1800-2023]
complexity: "complex"
clause: "35"
pages: "970-984"
importance: "Core"
---

# Clause 35: Direct programming interface

> **Part:** Part Three: Application Programming Interfaces · **Pages:** 970–984 (15 pages) · **Priority:** Core

## Study Summary

Direct Programming Interface (DPI-C): `import "DPI-C"` and `export "DPI-C"`, pure/context calls, and C type mappings.

## LRM Opening Snapshot

35. Direct programming interface This clause describes the following: — Direct programming interface (DPI) tasks and functions — Importing and exporting functions — Importing and exporting tasks — Disabling DPI tasks and functions This clause highlights the DPI and provides a detailed description of the SystemVerilog layer of the interface. The C layer is defined in Annex H. DPI is an interface between SystemVerilog and a foreign programming language. It consists of two separate layers: the SystemVerilog layer and a foreign language layer. Both sides of DPI are fully isolated. Which programming language is actually used as the foreign language is transparent and irrelevant for the SystemVerilog side of this interface.

## Related Study Nodes

[[annex-h]] · [[annex-i]] · [[annex-j]] · [[clause-13]] · [[ipc-and-dpi]]

## Subsections & Page Map (9 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `35.1` | General | p. 970 |
| `35.2` | Overview | p. 970 |
| `35.3` | Two layers of DPI | p. 971 |
| `35.4` | Global name space of imported and exported functions | p. 972 |
| `35.5` | Imported tasks and functions | p. 973 |
| `35.6` | Calling imported functions | p. 981 |
| `35.7` | Exported functions | p. 982 |
| `35.8` | Exported tasks | p. 983 |
| `35.9` | Disabling DPI tasks and functions | p. 983 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
