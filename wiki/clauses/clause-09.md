---
title: "Clause 9 — Processes"
category: "Procedural RTL & Expressions"
tags: [clause, procedural-rtl, essential, ieee-1800-2023]
complexity: "moderate"
clause: "9"
pages: "220-246"
importance: "Essential"
---

# Clause 9: Processes

> **Part:** Part One: Design and Verification Constructs · **Pages:** 220–246 (27 pages) · **Priority:** Essential

## Study Summary

Defines `initial`, `always`, `always_comb`, `always_ff`, `always_latch`, `final`, `fork...join/join_any/join_none`, and `std::process` control.

## LRM Opening Snapshot

This clause describes the following: — Structured procedures (initial procedures, always procedures, final procedures) — Block statements (begin-end sequential blocks, fork-join parallel blocks) — Timing control (delays, events, waits, intra-assignment) — Process threads and process control 9.2 Structured procedures All structured procedures in SystemVerilog are specified within one of the following constructs: — initial procedure, denoted with the keyword initial (see 9.2.1) — always procedure, denoted with the keywords: • always_comb (see 9.2.2.2) • always_latch (see 9.2.2.3) • always_ff (see 9.2.2.4) — final procedure, denoted with the keyword final (see 9.2.3) The syntax for these structured procedures is shown in Syntax 9-1.

## Related Study Nodes

[[clause-04]] · [[clause-10]] · [[clause-12]] · [[clause-15]] · [[rtl-best-practices]] · [[ipc-and-dpi]]

## Subsections & Page Map (7 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `9.1` | General | p. 220 |
| `9.2` | Structured procedures | p. 220 |
| `9.3` | Block statements | p. 224 |
| `9.4` | Procedural timing controls | p. 230 |
| `9.5` | Process execution threads | p. 240 |
| `9.6` | Process control | p. 240 |
| `9.7` | Fine-grain process control | p. 244 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
