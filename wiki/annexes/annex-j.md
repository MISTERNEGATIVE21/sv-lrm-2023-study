---
title: "Annex J — Inclusion of foreign language code"
category: "Normative & Informative Annexes"
tags: [annex, annexes, reference, ieee-1800-2023]
complexity: "simple"
clause: "Annex J"
pages: "1302-1305"
importance: "Reference"
---

# Annex J: Inclusion of foreign language code

> **Part:** Annexes · **Pages:** 1302–1305 (4 pages) · **Priority:** Reference

## Study Summary

Conventions for linking/loading foreign object code.

## LRM Opening Snapshot

Inclusion of foreign language code This annex describes common guidelines for the inclusion of foreign language code into a SystemVerilog application. The intention of these guidelines is to enable the redistribution of C binaries in shared object form. Foreign language code is functionality that is included into SystemVerilog using the DPI. As a result, all statements of this annex apply only to code included using this interface; code included by using other interfaces (e.g., VPI) is outside the scope of this standard. Due to the nature of the DPI, most foreign language code is usually created from C or C++ source code, although nothing precludes the creation of appropriate object code from other languages.

## Related Study Nodes

[[clause-35]]

## Subsections & Page Map (4 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `J.1` | General | p. 1302 |
| `J.2` | Overview | p. 1302 |
| `J.3` | Location independence | p. 1303 |
| `J.4` | Object code inclusion | p. 1303 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
