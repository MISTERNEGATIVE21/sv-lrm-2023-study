---
title: "Annex I — svdpi.h"
category: "Normative & Informative Annexes"
tags: [annex, annexes, reference, ieee-1800-2023]
complexity: "moderate"
clause: "Annex I"
pages: "1292-1301"
importance: "Reference"
---

# Annex I: svdpi.h

> **Part:** Annexes · **Pages:** 1292–1301 (10 pages) · **Priority:** Reference

## Study Summary

Full `svdpi.h` C header file definition.

## LRM Opening Snapshot

This annex lists the contents of the svdpi.h include file. This is a normative include file that shall be provided by all SystemVerilog simulators. However, there is deprecated functionality at the bottom of the file that need not be provided. This functionality is clearly delimited by comments in the file. Implementations shall define the types uint8_t and uint32_t, but the exact method of doing so is not prescribed by this standard. The section in the include file shown below is a suggested way of defining uint8_t and uint32_t for a wide variety of SystemVerilog platforms. * SystemVerilog Direct Programming Interface (DPI).

## Related Study Nodes

[[clause-35]] · [[annex-h]]

## Subsections & Page Map (3 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `I.1` | General | p. 1292 |
| `I.2` | Overview | p. 1292 |
| `I.3` | Source code | p. 1292 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
