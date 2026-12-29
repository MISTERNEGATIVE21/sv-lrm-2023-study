---
title: "Annex G — Std package"
category: "Normative & Informative Annexes"
tags: [annex, annexes, essential, ieee-1800-2023]
complexity: "moderate"
clause: "Annex G"
pages: "1257-1258"
importance: "Essential"
---

# Annex G: Std package

> **Part:** Annexes · **Pages:** 1257–1258 (2 pages) · **Priority:** Essential

## Study Summary

Built-in `std` package prototypes: `semaphore`, `mailbox`, `randomize`, `process` (`:final`), and 2023 `weak_reference`.

## LRM Opening Snapshot

This annex describes the contents of the built-in standard package, including the following: — The semaphore class — The randomize function — The weak reference class The standard package contains system types (see 26.7). The following types are provided by the std built-in package. The descriptions of the semantics of these types are defined in the indicated subclauses. The semaphore class is described in 15.3, and its prototype is as follows: function new(int keyCount = 0); function void put(int keyCount = 1); task get(int keyCount = 1); function int try_get(int keyCount = 1); The mailbox class is described in 15.

## Related Study Nodes

[[clause-08]] · [[clause-09]] · [[clause-15]] · [[clause-18]] · [[clause-26]] · [[whats-new-2023]]

## Subsections & Page Map (7 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `G.1` | General | p. 1257 |
| `G.2` | Overview | p. 1257 |
| `G.3` | Semaphore | p. 1257 |
| `G.4` | Mailbox | p. 1257 |
| `G.5` | Randomize | p. 1258 |
| `G.6` | Process | p. 1258 |
| `G.7` | Weak reference | p. 1258 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
