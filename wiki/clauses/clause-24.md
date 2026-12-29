---
title: "Clause 24 — Programs"
category: "Hierarchy, Interfaces & Packages"
tags: [clause, hierarchy-design, core, ieee-1800-2023]
complexity: "moderate"
clause: "24"
pages: "774-779"
importance: "Core"
---

# Clause 24: Programs

> **Part:** Part Two: Hierarchy Constructs · **Pages:** 774–779 (6 pages) · **Priority:** Core

## Study Summary

Program blocks, Reactive region execution semantics, `$exit`, and anonymous programs.

## LRM Opening Snapshot

This clause describes the following: — Program declarations — Program scheduling semantics — Programs in conjunction with clocking blocks — Anonymous programs The module is the basic building block for designs. Modules can contain hierarchies of other modules, nets, variables, subroutine declarations, and procedural statements within always and initial procedures. This construct works extremely well for the description of hardware. However, for the testbench, the emphasis is not in the hardware-level details such as wires, structural hierarchy, and interconnects, but in modeling the complete environment in which a design is verified.

## Related Study Nodes

[[clause-04]] · [[clause-14]] · [[clause-25]] · [[scheduling-regions]] · [[interfaces-clocking]]

## Subsections & Page Map (7 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `24.1` | General | p. 774 |
| `24.2` | Overview | p. 774 |
| `24.3` | The program construct | p. 774 |
| `24.4` | Eliminating testbench races | p. 778 |
| `24.5` | Blocking tasks in cycle/event mode | p. 778 |
| `24.6` | Program-wide space and anonymous programs | p. 779 |
| `24.7` | Program control tasks | p. 779 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
