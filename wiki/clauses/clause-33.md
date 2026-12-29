---
title: "Clause 33 — Configuring the contents of a design"
category: "Hierarchy, Interfaces & Packages"
tags: [clause, hierarchy-design, reference, ieee-1800-2023]
complexity: "moderate"
clause: "33"
pages: "934-948"
importance: "Reference"
---

# Clause 33: Configuring the contents of a design

> **Part:** Part Two: Hierarchy Constructs · **Pages:** 934–948 (15 pages) · **Priority:** Reference

## Study Summary

Design configurations (`config`, `design`, `liblist`, `instance`, `cell`) for binding alternate module implementations.

## LRM Opening Snapshot

33. Configuring the contents of a design This clause describes the following: — Configuration libraries — Configuration syntax — Using libraries and configurations To facilitate both the sharing of SystemVerilog designs between designers and/or design groups and the repeatability of the exact contents of a given simulation (or other tool) session, the concept of configurations is used in the SystemVerilog language. A configuration is simply an explicit set of rules to specify the exact source description to be used to represent each instance in a design. The operation of selecting a source representation for an instance is referred to as binding the instance. The following example shows a simple configuration problem: file top.v file adder.

## Related Study Nodes

[[clause-03]] · [[clause-23]]

## Subsections & Page Map (8 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `33.1` | General | p. 934 |
| `33.2` | Overview | p. 934 |
| `33.3` | Libraries | p. 935 |
| `33.4` | Configurations | p. 937 |
| `33.5` | Using libraries and configs | p. 943 |
| `33.6` | Configuration examples | p. 944 |
| `33.7` | Displaying library binding information | p. 946 |
| `33.8` | Library mapping examples | p. 946 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
