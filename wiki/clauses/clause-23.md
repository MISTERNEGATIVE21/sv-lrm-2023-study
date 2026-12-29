---
title: "Clause 23 — Modules and hierarchy"
category: "Hierarchy, Interfaces & Packages"
tags: [clause, hierarchy-design, essential, ieee-1800-2023]
complexity: "complex"
clause: "23"
pages: "728-773"
importance: "Essential"
---

# Clause 23: Modules and hierarchy

> **Part:** Part Two: Hierarchy Constructs · **Pages:** 728–773 (46 pages) · **Priority:** Essential

## Study Summary

Modules, port connection styles (`.*`, `.name`), parameters vs localparams, `bind`, hierarchical names, and elaboration rules.

## LRM Opening Snapshot

23. Modules and hierarchy This clause describes the following: — Formal syntax for module definitions — Formal syntax for module instantiations — Hierarchical name referencing — Parameter redefinition — Elaboration considerations The module construct is the basic building block of a SystemVerilog design. The primary purpose of a module is to encapsulate the data, functionality, and timing of digital hardware objects. A module can represent low-level digital components, such as a simple AND gate, or an entire complex digital system. A module can represent function and timing at a very detailed level, at a very abstract level, or as a mix of abstract and detail levels.

## Related Study Nodes

[[clause-03]] · [[clause-25]] · [[clause-26]] · [[clause-27]] · [[clause-33]] · [[rtl-best-practices]]

## Subsections & Page Map (11 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `23.1` | General | p. 728 |
| `23.2` | Module definitions | p. 728 |
| `23.3` | Module instances (hierarchy) | p. 740 |
| `23.4` | Nested modules | p. 751 |
| `23.5` | Extern modules | p. 752 |
| `23.6` | Hierarchical names | p. 753 |
| `23.7` | Member selects and hierarchical names | p. 757 |
| `23.8` | Upwards name referencing | p. 759 |
| `23.9` | Scope rules | p. 761 |
| `23.10` | Overriding module parameters | p. 763 |
| `23.11` | Binding auxiliary code to scopes or instances | p. 771 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
