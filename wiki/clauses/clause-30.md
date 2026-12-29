---
title: "Clause 30 — Specify blocks"
category: "Gate-Level, UDPs & Timing"
tags: [clause, gate-timing, reference, ieee-1800-2023]
complexity: "complex"
clause: "30"
pages: "871-894"
importance: "Reference"
---

# Clause 30: Specify blocks

> **Part:** Part Two: Hierarchy Constructs · **Pages:** 871–894 (24 pages) · **Priority:** Reference

## Study Summary

Specify blocks, module path declarations (`specparam`, `=>`, `*>`) and pulse filtering behavior.

## LRM Opening Snapshot

This clause describes the following: — Module path declarations — Module path delays — Mixed path and distributed delays — Pulse control filtering Two types of constructs are often used to describe delays for structural models such as ASIC cells. They are — Distributed delays, which specify the time it takes events to propagate through gates and nets inside — Module path delays, which describe the time it takes an event at a source (input port or inout port) to propagate to a destination (output port or inout port) This clause describes how paths are specified in a module and how delays are assigned to these paths. 30.

## Related Study Nodes

[[clause-31]] · [[clause-32]]

## Subsections & Page Map (7 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `30.1` | General | p. 871 |
| `30.2` | Overview | p. 871 |
| `30.3` | Specify block declaration | p. 871 |
| `30.4` | Module path declarations | p. 872 |
| `30.5` | Assigning delays to module paths | p. 881 |
| `30.6` | Mixing module path delays and distributed delays | p. 885 |
| `30.7` | Detailed control of pulse filtering behavior | p. 886 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
