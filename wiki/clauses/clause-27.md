---
title: "Clause 27 — Generate constructs"
category: "Hierarchy, Interfaces & Packages"
tags: [clause, hierarchy-design, core, ieee-1800-2023]
complexity: "moderate"
clause: "27"
pages: "818-828"
importance: "Core"
---

# Clause 27: Generate constructs

> **Part:** Part Two: Hierarchy Constructs · **Pages:** 818–828 (11 pages) · **Priority:** Core

## Study Summary

Generate constructs: `genvar`, loop generates, conditional `if`/`case` generates, and hierarchical naming of generate blocks.

## LRM Opening Snapshot

This clause describes the following: — Loop generate constructs — Conditional generate constructs — External names in unnamed generate constructs Generate constructs are used to either conditionally or multiply instantiate generate blocks into a model. A generate block is a collection of one or more module items. A generate block may not contain port declarations, specify blocks, or specparam declarations. Parameters declared in generate blocks shall be treated as localparams (see 6.20.4). All other module items, including other generate constructs, are allowed in a generate block. Generate constructs provide the ability for parameter values to affect the structure of the design.

## Related Study Nodes

[[clause-23]] · [[rtl-best-practices]]

## Subsections & Page Map (6 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `27.1` | General | p. 818 |
| `27.2` | Overview | p. 818 |
| `27.3` | Generate construct syntax | p. 818 |
| `27.4` | Loop generate constructs | p. 820 |
| `27.5` | Conditional generate constructs | p. 824 |
| `27.6` | External names for unnamed generate blocks | p. 827 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
