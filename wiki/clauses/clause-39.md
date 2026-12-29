---
title: "Clause 39 — Assertion API"
category: "Foreign APIs (DPI-C & VPI)"
tags: [clause, apis-pli, reference, ieee-1800-2023]
complexity: "moderate"
clause: "39"
pages: "1147-1155"
importance: "Reference"
---

# Clause 39: Assertion API

> **Part:** Part Three: Application Programming Interfaces · **Pages:** 1147–1155 (9 pages) · **Priority:** Reference

## Study Summary

Assertion API for registering callbacks and inspecting SVA state from C tools.

## LRM Opening Snapshot

This clause describes the following: — SystemVerilog assertion API — Obtaining assertion handles — Assertions system callbacks — Assertion control API functions SystemVerilog provides assertion capabilities to enable the following: — A user’s C code to react to assertion events — Third-party assertion “waveform” dumping tools to be written — Third-party assertion coverage tools to be written — Third-party assertion debug tools to be written This subclause defines how to obtain assertion handles and other static assertion information. 39.3.1 Obtaining assertion handles SystemVerilog extends the VPI navigation model to encompass assertions, properties, and sequences.

## Related Study Nodes

[[clause-16]] · [[clause-36]]

## Subsections & Page Map (5 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `39.1` | General | p. 1147 |
| `39.2` | Overview | p. 1147 |
| `39.3` | Static information | p. 1147 |
| `39.4` | Dynamic information | p. 1148 |
| `39.5` | Control functions | p. 1152 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
