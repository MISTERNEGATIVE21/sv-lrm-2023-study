---
title: "Clause 11 — Operators and expressions"
category: "Procedural RTL & Expressions"
tags: [clause, procedural-rtl, essential, ieee-1800-2023]
complexity: "complex"
clause: "11"
pages: "269-313"
importance: "Essential"
---

# Clause 11: Operators and expressions

> **Part:** Part One: Design and Verification Constructs · **Pages:** 269–313 (45 pages) · **Priority:** Essential

## Study Summary

Defines operators, precedence, bit-length and signedness rules, streaming operators (`{<<{}}`, `{>>{}}`), and `inside`/wildcard equality.

## LRM Opening Snapshot

11. Operators and expressions This clause describes the following: — Expression semantics — Operations on expressions — Operator precedence — Operand size extension rules — Signed and unsigned operation rules — Bit-select and part-select operations and longest static prefix — Bit-stream operations This clause describes the operators and operands available in SystemVerilog and how to use them to form expressions. An expression is a construct that combines operands with operators to produce a result that is a function of the values of the operands and the semantic meaning of the operator. Any legal operand, such as a net bit- select, without any operator is considered an expression.

## Related Study Nodes

[[clause-06]] · [[clause-07]] · [[clause-10]] · [[data-types-guide]]

## Subsections & Page Map (12 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `11.1` | General | p. 269 |
| `11.2` | Overview | p. 269 |
| `11.3` | Operators | p. 270 |
| `11.4` | Operator descriptions | p. 275 |
| `11.5` | Operands | p. 295 |
| `11.6` | Expression bit lengths | p. 298 |
| `11.7` | Signed expressions | p. 301 |
| `11.8` | Expression evaluation rules | p. 302 |
| `11.9` | Tagged union expressions and member access | p. 303 |
| `11.10` | String literal expressions | p. 304 |
| `11.11` | Minimum, typical, and maximum delay expressions | p. 306 |
| `11.12` | Let construct | p. 307 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
