---
title: "Clause 22 — Compiler directives"
category: "System Tasks, I/O & Directives"
tags: [clause, system-io, core, ieee-1800-2023]
complexity: "moderate"
clause: "22"
pages: "704-727"
importance: "Core"
---

# Clause 22: Compiler directives

> **Part:** Part One: Design and Verification Constructs · **Pages:** 704–727 (24 pages) · **Priority:** Core

## Study Summary

Compiler directives: `` `define ``, `` `include ``, `` `ifdef ``, `` `timescale ``, `` `default_nettype ``, `` `pragma ``, and `` `resetall ``.

## LRM Opening Snapshot

This clause describes the following compiler directives (listed alphabetically): `__FILE__ [22.13] `__LINE__ [22.13] `begin_keywords [22.14] `celldefine [22.10] `default_nettype [22.8] `define [22.5.1] `else [22.6] `elsif [22.6] `end_keywords [22.14] `endcelldefine [22.10] `endif [22.6] `ifdef [22.6] `ifndef [22.6] `include [22.4] `line [22.12] `nounconnected_drive [22.9] `pragma [22.11] `resetall [22.3] `timescale [22.7] `unconnected_drive [22.9] `undef [22.5.2] `undefineall [22.5.3] All compiler directives are preceded by the (`) character. This character is called grave accent (ASCII 0x60). It is different from the character ('), which is the apostrophe character (ASCII 0x27).

## Related Study Nodes

[[clause-05]] · [[clause-03]] · [[clause-26]]

## Subsections & Page Map (14 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `22.1` | General | p. 704 |
| `22.2` | Overview | p. 704 |
| `22.3` | `resetall | p. 705 |
| `22.4` | `include | p. 705 |
| `22.5` | `define, `undef, and `undefineall | p. 706 |
| `22.6` | `ifdef, `else, `elsif, `endif, `ifndef | p. 712 |
| `22.7` | `timescale | p. 716 |
| `22.8` | `default_nettype | p. 718 |
| `22.9` | `unconnected_drive and `nounconnected_drive | p. 718 |
| `22.10` | `celldefine and `endcelldefine | p. 718 |
| `22.11` | `pragma | p. 718 |
| `22.12` | `line | p. 719 |
| `22.13` | `__FILE__ and `__LINE__ | p. 720 |
| `22.14` | `begin_keywords, `end_keywords | p. 721 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
