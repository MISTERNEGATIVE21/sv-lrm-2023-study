---
title: "Clause 26 — Packages"
category: "Hierarchy, Interfaces & Packages"
tags: [clause, hierarchy-design, essential, ieee-1800-2023]
complexity: "moderate"
clause: "26"
pages: "807-817"
importance: "Essential"
---

# Clause 26: Packages

> **Part:** Part Two: Hierarchy Constructs · **Pages:** 807–817 (11 pages) · **Priority:** Essential

## Study Summary

Packages, wildcard vs explicit imports, search order rules, `export`, package headers, and the built-in `std` package.

## LRM Opening Snapshot

This clause describes the following: — Package declarations — Referencing data within packages — Package search order rules — Exporting imported names from packages — The std built-in package 26.2 Package declarations SystemVerilog packages provide an additional mechanism for sharing parameters, data, type, task, function, sequence, property, and checker declarations among multiple SystemVerilog modules, interfaces, programs, and checkers. Packages are explicitly named scopes appearing at the outermost level of the source text (at the same level as top-level modules and primitives). Types, nets, variables, tasks, functions, sequences, properties, and checkers may be declared within a package.

## Related Study Nodes

[[clause-03]] · [[clause-08]] · [[clause-23]] · [[annex-g]] · [[rtl-best-practices]]

## Subsections & Page Map (7 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `26.1` | General | p. 807 |
| `26.2` | Package declarations | p. 807 |
| `26.3` | Referencing data in packages | p. 808 |
| `26.4` | Using packages in module headers | p. 812 |
| `26.5` | Search order rules | p. 813 |
| `26.6` | Exporting imported names from packages | p. 815 |
| `26.7` | The std built-in package | p. 816 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
