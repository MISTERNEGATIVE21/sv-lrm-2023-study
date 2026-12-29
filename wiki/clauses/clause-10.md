---
title: "Clause 10 — Assignment statements"
category: "Procedural RTL & Expressions"
tags: [clause, procedural-rtl, essential, ieee-1800-2023]
complexity: "moderate"
clause: "10"
pages: "247-268"
importance: "Essential"
---

# Clause 10: Assignment statements

> **Part:** Part One: Design and Verification Constructs · **Pages:** 247–268 (22 pages) · **Priority:** Essential

## Study Summary

Covers continuous assignments, procedural blocking (`=`) vs nonblocking (`<=`), procedural continuous assign, and assignment patterns.

## LRM Opening Snapshot

10. Assignment statements This clause describes the following: — Continuous assignments — Procedural blocking and nonblocking assignments — Procedural continuous assignments (assign, deassign, force, release) The assignment is the basic mechanism for placing values into nets and variables. There are two basic forms — The continuous assignment, which assigns values to nets or variables — The procedural assignment, which assigns values to variables Continuous assignments drive nets or variables in a manner similar to the way gates drive nets or variables. The expression on the right-hand side can be thought of as a combinational circuit that drives the net or variable continuously. In contrast, procedural assignments put values in variables.

## Related Study Nodes

[[clause-04]] · [[clause-06]] · [[clause-11]] · [[scheduling-regions]] · [[rtl-best-practices]]

## Subsections & Page Map (11 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `10.1` | General | p. 247 |
| `10.2` | Overview | p. 247 |
| `10.3` | Continuous assignments | p. 248 |
| `10.4` | Procedural assignments | p. 251 |
| `10.5` | Variable declaration assignment (variable initialization) | p. 256 |
| `10.6` | Procedural continuous assignments | p. 256 |
| `10.7` | Assignment extension and truncation | p. 258 |
| `10.8` | Assignment-like contexts | p. 259 |
| `10.9` | Assignment patterns | p. 260 |
| `10.10` | Unpacked array concatenation | p. 264 |
| `10.11` | Net aliasing | p. 267 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
