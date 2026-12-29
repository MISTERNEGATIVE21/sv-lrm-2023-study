---
title: "Clause 4 — Scheduling semantics"
category: "Foundations & Scheduling"
tags: [clause, foundations, essential, ieee-1800-2023]
complexity: "complex"
clause: "4"
pages: "62-72"
importance: "Essential"
---

# Clause 4: Scheduling semantics

> **Part:** Part One: Design and Verification Constructs · **Pages:** 62–72 (11 pages) · **Priority:** Essential

## Study Summary

Defines the stratified event queue across Active, Inactive, NBA, Observed, Reactive, Re-Inactive, Re-NBA, and Postponed regions.

## LRM Opening Snapshot

This clause describes the following: — Event-based simulation scheduling semantics — SystemVerilog’s stratified event scheduling algorithm — Determinism and nondeterminism of event ordering — Possible sources of race conditions — PLI callback control points 4.2 Execution of a hardware model and its verification environment The balance of the clauses of this standard describe the behavior of each of the elements of the language. This clause gives an overview of the interactions between these elements, especially with respect to the scheduling and execution of events. The elements that make up the SystemVerilog language can be used to describe the behavior, at varying levels of abstraction, of electronic hardware.

## Related Study Nodes

[[clause-03]] · [[clause-09]] · [[clause-10]] · [[clause-14]] · [[clause-16]] · [[clause-24]] · [[scheduling-regions]]

## Subsections & Page Map (10 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `4.1` | General | p. 62 |
| `4.2` | Execution of a hardware model and its verification environment | p. 62 |
| `4.3` | Event simulation | p. 62 |
| `4.4` | Stratified event scheduler | p. 63 |
| `4.5` | SystemVerilog simulation reference algorithm | p. 68 |
| `4.6` | Determinism | p. 69 |
| `4.7` | Nondeterminism | p. 69 |
| `4.8` | Race conditions | p. 69 |
| `4.9` | Scheduling implication of assignments | p. 70 |
| `4.10` | PLI callback control points | p. 71 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
