---
title: "Clause 14 — Clocking blocks"
category: "Verification (SVA, CRV & Coverage)"
tags: [clause, verification, essential, ieee-1800-2023]
complexity: "complex"
clause: "14"
pages: "354-371"
importance: "Essential"
---

# Clause 14: Clocking blocks

> **Part:** Part One: Design and Verification Constructs · **Pages:** 354–371 (18 pages) · **Priority:** Essential

## Study Summary

Specifies clocking blocks, input/output skews, clocking drives (`<=`), default clocking, and race-free testbench synchronization.

## LRM Opening Snapshot

This clause describes the following: — Clocking block declarations — Input and output skews — Clocking block signal events — Synchronous events — Synchronous drives Module port connections and interfaces can specify the signals or nets through which a testbench communicates with a device under test (DUT). However, such specification does not explicitly denote any timing disciplines, synchronization requirements, or clocking paradigms. The clocking block construct identifies clock signals and captures the timing and synchronization requirements of the blocks being modeled. A clocking block is defined between the keywords clocking and endclocking.

## Related Study Nodes

[[clause-04]] · [[clause-16]] · [[clause-24]] · [[clause-25]] · [[interfaces-clocking]] · [[scheduling-regions]]

## Subsections & Page Map (16 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `14.1` | General | p. 354 |
| `14.2` | Overview | p. 354 |
| `14.3` | Clocking block declaration | p. 354 |
| `14.4` | Input and output skews | p. 356 |
| `14.5` | Hierarchical expressions | p. 357 |
| `14.6` | Signals in multiple clocking blocks | p. 358 |
| `14.7` | Clocking block scope and lifetime | p. 358 |
| `14.8` | Multiple clocking blocks example | p. 358 |
| `14.9` | Interfaces and clocking blocks | p. 359 |
| `14.10` | Clocking block events | p. 360 |
| `14.11` | Cycle delay: ## | p. 361 |
| `14.12` | Default clocking | p. 361 |
| `14.13` | Input sampling | p. 363 |
| `14.14` | Global clocking | p. 363 |
| `14.15` | Synchronous events | p. 367 |
| `14.16` | Synchronous drives | p. 368 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
