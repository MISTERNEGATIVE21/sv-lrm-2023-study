---
title: "Annex H — DPI C layer"
category: "Normative & Informative Annexes"
tags: [annex, annexes, core, ieee-1800-2023]
complexity: "complex"
clause: "Annex H"
pages: "1259-1291"
importance: "Core"
---

# Annex H: DPI C layer

> **Part:** Annexes · **Pages:** 1259–1291 (33 pages) · **Priority:** Core

## Study Summary

Normative DPI C-layer specification, open arrays, logic vectors, and portability rules.

## LRM Opening Snapshot

This annex describes the foreign language side of the direct programming interface (DPI). The SystemVerilog DPI allows direct inter-language function calls between SystemVerilog and any foreign programming language with a C function call protocol and linking model, as follows: — Functions implemented in C and given import declarations in SystemVerilog can be called from SystemVerilog; such functions are referred to as imported functions. — Functions implemented in SystemVerilog and specified in export declarations can be called from C; such functions are referred to as exported functions. — Tasks implemented in SystemVerilog and specified in export declarations can be called from C; such functions are referred to as exported tasks.

## Related Study Nodes

[[clause-35]] · [[annex-i]] · [[ipc-and-dpi]]

## Subsections & Page Map (14 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `H.1` | General | p. 1259 |
| `H.2` | Overview | p. 1259 |
| `H.3` | Naming conventions | p. 1260 |
| `H.4` | Portability | p. 1260 |
| `H.5` | svdpi.h include file | p. 1260 |
| `H.6` | Semantic constraints | p. 1261 |
| `H.7` | Data types | p. 1263 |
| `H.8` | Argument passing modes | p. 1267 |
| `H.9` | Context tasks and functions | p. 1270 |
| `H.10` | Include files | p. 1274 |
| `H.11` | Arrays | p. 1277 |
| `H.12` | Open arrays | p. 1280 |
| `H.13` | Time and timescale | p. 1286 |
| `H.14` | SV3.1a-compatible access to packed data (deprecated functionality) | p. 1286 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
