---
title: "Clause 31 — Timing checks"
category: "Gate-Level, UDPs & Timing"
tags: [clause, gate-timing, reference, ieee-1800-2023]
complexity: "complex"
clause: "31"
pages: "895-923"
importance: "Reference"
---

# Clause 31: Timing checks

> **Part:** Part Two: Hierarchy Constructs · **Pages:** 895–923 (29 pages) · **Priority:** Reference

## Study Summary

Timing checks: `$setup`, `$hold`, `$setuphold`, `$recovery`, `$removal`, `$width`, `$period`, notifiers, and conditioned events.

## LRM Opening Snapshot

This clause describes the following: — Stability timing checks — Clock and control timing checks — Edge control specifiers — Enabling timing checks — Vectors in timing checks — Negative timing checks Timing checks can be placed in specify blocks to verify the timing performance of a design by making sure critical events occur within given time limits. The syntax for system timing checks is given in Syntax 31-1.

## Related Study Nodes

[[clause-30]] · [[clause-32]]

## Subsections & Page Map (9 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `31.1` | General | p. 895 |
| `31.2` | Overview | p. 895 |
| `31.3` | Timing checks using a stability window | p. 898 |
| `31.4` | Timing checks for clock and control signals | p. 905 |
| `31.5` | Edge-control specifiers | p. 914 |
| `31.6` | Notifiers: user-defined responses to timing violations | p. 915 |
| `31.7` | Enabling timing checks with conditioned events | p. 917 |
| `31.8` | Vector signals in timing checks | p. 918 |
| `31.9` | Negative timing checks | p. 919 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
