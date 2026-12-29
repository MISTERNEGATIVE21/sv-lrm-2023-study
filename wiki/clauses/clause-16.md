---
title: "Clause 16 — Assertions"
category: "Verification (SVA, CRV & Coverage)"
tags: [clause, verification, essential, ieee-1800-2023]
complexity: "complex"
clause: "16"
pages: "383-502"
importance: "Essential"
---

# Clause 16: Assertions

> **Part:** Part One: Design and Verification Constructs · **Pages:** 383–502 (120 pages) · **Priority:** Essential

## Study Summary

Deep specification of immediate, deferred, and concurrent SystemVerilog Assertions (SVA): sequences, properties, operators, and `bind`.

## LRM Opening Snapshot

This clause describes the following: — Immediate assertions — Concurrent assertions — Sequence specifications — Property specifications An assertion specifies a behavior of the system. Assertions are primarily used to validate the behavior of a design. In addition, assertions can be used to provide functional coverage and to flag that input stimulus, which is used for validation, does not conform to assumed requirements. An assertion appears as an assertion statement that states the verification function to be performed. The statement shall be of one of the following kinds: — assert, to specify the property as an obligation for the design that is to be checked to verify that the property holds.

## Related Study Nodes

[[clause-04]] · [[clause-14]] · [[clause-17]] · [[clause-39]] · [[annex-f]] · [[assertions-sva]]

## Subsections & Page Map (18 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `16.1` | General | p. 383 |
| `16.2` | Overview | p. 383 |
| `16.3` | Immediate assertions | p. 383 |
| `16.4` | Deferred assertions | p. 386 |
| `16.5` | Concurrent assertions overview | p. 393 |
| `16.6` | Boolean expressions | p. 396 |
| `16.7` | Sequences | p. 398 |
| `16.8` | Declaring sequences | p. 402 |
| `16.9` | Sequence operations | p. 410 |
| `16.10` | Local variables | p. 432 |
| `16.11` | Calling subroutines on match of a sequence | p. 438 |
| `16.12` | Declaring properties | p. 439 |
| `16.13` | Multiclock support | p. 465 |
| `16.14` | Concurrent assertions | p. 475 |
| `16.15` | Disable iff resolution | p. 493 |
| `16.16` | Clock resolution | p. 495 |
| `16.17` | Expect statement | p. 500 |
| `16.18` | Clocking blocks and concurrent assertions | p. 501 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
