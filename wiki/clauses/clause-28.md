---
title: "Clause 28 — Gate-level and switch-level modeling"
category: "Gate-Level, UDPs & Timing"
tags: [clause, gate-timing, reference, ieee-1800-2023]
complexity: "complex"
clause: "28"
pages: "829-859"
importance: "Reference"
---

# Clause 28: Gate-level and switch-level modeling

> **Part:** Part Two: Hierarchy Constructs · **Pages:** 829–859 (31 pages) · **Priority:** Reference

## Study Summary

Gate-level primitives (`and`, `or`, `bufif1`, etc.), MOS/CMOS switches, logic strengths, and gate/net delays.

## LRM Opening Snapshot

28. Gate-level and switch-level modeling This clause describes the following: — Gate and switch primitives — Logic strength modeling — Gate and net delays This clause describes the syntax and semantics of the built-in primitives of gate- and switch-level modeling and how a hardware design can be described using these primitives. There are 14 logic gates and 12 switches predefined in the SystemVerilog to provide the gate- and switch-level modeling facility. Modeling with logic gates and switches has the following advantages: — Gates provide a much closer one-to-one mapping between the actual circuit and the model. — There is no continuous assignment equivalent to the bidirectional transfer gate. 28.

## Related Study Nodes

[[clause-29]] · [[clause-30]]

## Subsections & Page Map (16 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `28.1` | General | p. 829 |
| `28.2` | Overview | p. 829 |
| `28.3` | Gate and switch declaration syntax | p. 829 |
| `28.4` | and, nand, nor, or, xor, and xnor gates | p. 835 |
| `28.5` | buf and not gates | p. 836 |
| `28.6` | bufif1, bufif0, notif1, and notif0 gates | p. 837 |
| `28.7` | MOS switches | p. 838 |
| `28.8` | Bidirectional pass switches | p. 839 |
| `28.9` | CMOS switches | p. 840 |
| `28.10` | pullup and pulldown sources | p. 841 |
| `28.11` | Logic strength modeling | p. 842 |
| `28.12` | Strengths and values of combined signals | p. 843 |
| `28.13` | Strength reduction by nonresistive devices | p. 855 |
| `28.14` | Strength reduction by resistive devices | p. 855 |
| `28.15` | Strengths of net types | p. 855 |
| `28.16` | Gate and net delays | p. 856 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
