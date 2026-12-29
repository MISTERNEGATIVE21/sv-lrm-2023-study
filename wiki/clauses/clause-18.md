---
title: "Clause 18 — Constrained random value generation"
category: "Verification (SVA, CRV & Coverage)"
tags: [clause, verification, essential, ieee-1800-2023]
complexity: "complex"
clause: "18"
pages: "522-574"
importance: "Essential"
---

# Clause 18: Constrained random value generation

> **Part:** Part One: Design and Verification Constructs · **Pages:** 522–574 (53 pages) · **Priority:** Essential

## Study Summary

Constrained random value generation: `rand`/`randc`, `constraint`, `soft`, `unique`, `dist`, `solve...before`, inline constraints, and `randomize(null)`.

## LRM Opening Snapshot

18. Constrained random value generation This clause describes the following: — Randomization methods — Disabling randomization — Controlling constraints — Scope variable randomization — Seeding the random number generator (RNG) — Random weighted case statements — Random sequence generation Constraint-driven test generation allows users to automatically generate tests for functional verification. Random testing can be more effective than a traditional, directed testing approach. By specifying constraints, one can easily create tests that can find hard-to-reach corner cases. SystemVerilog allows users to specify constraints in a compact, declarative way.

## Related Study Nodes

[[clause-08]] · [[clause-19]] · [[annex-g]] · [[constrained-random]] · [[whats-new-2023]]

## Subsections & Page Map (17 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `18.1` | General | p. 522 |
| `18.2` | Overview | p. 522 |
| `18.3` | Concepts and usage | p. 522 |
| `18.4` | Random variables | p. 525 |
| `18.5` | Constraint blocks | p. 528 |
| `18.6` | Randomization methods | p. 550 |
| `18.7` | Inline constraints—randomize() with | p. 552 |
| `18.8` | Disabling random variables with rand_mode() | p. 554 |
| `18.9` | Controlling constraints with constraint_mode() | p. 556 |
| `18.10` | Dynamic constraint modification | p. 557 |
| `18.11` | Inline random variable control | p. 557 |
| `18.12` | Randomization of scope variables—std::randomize() | p. 558 |
| `18.13` | Random number system functions and methods | p. 560 |
| `18.14` | Random stability | p. 561 |
| `18.15` | Manually seeding randomize | p. 564 |
| `18.16` | Random weighted case—randcase | p. 564 |
| `18.17` | Random sequence generation—randsequence | p. 565 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
