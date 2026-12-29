---
title: "Annex F — Formal semantics of concurrent assertions"
category: "Normative & Informative Annexes"
tags: [annex, annexes, advanced, ieee-1800-2023]
complexity: "complex"
clause: "Annex F"
pages: "1234-1256"
importance: "Advanced"
---

# Annex F: Formal semantics of concurrent assertions

> **Part:** Annexes · **Pages:** 1234–1256 (23 pages) · **Priority:** Advanced

## Study Summary

Mathematical formal semantics of concurrent assertions and rewriting algorithms.

## LRM Opening Snapshot

Formal semantics of concurrent assertions This annex presents a formal semantics for SystemVerilog concurrent assertions. Immediate assertions and coverage statements are not discussed here. Throughout this annex, “assertion” is used to mean “concurrent assertion” and “iff” is used to mean “if and only if.” The semantics is defined by a relation that determines when a finite or infinite word (i.e., trace) satisfies an assertion. Intuitively, such a word represents a sequence of valuations of SystemVerilog variables sampled at the finest relevant granularity of time (e.g., at the granularity of simulator cycles). The process by which such words are produced is closely related to the SystemVerilog scheduling semantics and is not defined here.

## Related Study Nodes

[[clause-16]] · [[assertions-sva]]

## Subsections & Page Map (7 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `F.1` | General | p. 1234 |
| `F.2` | Overview | p. 1234 |
| `F.3` | Abstract syntax | p. 1235 |
| `F.4` | Rewriting algorithms | p. 1241 |
| `F.5` | Semantics | p. 1245 |
| `F.6` | Extended expressions | p. 1255 |
| `F.7` | Recursive properties | p. 1255 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
