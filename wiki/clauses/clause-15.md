---
title: "Clause 15 — Interprocess synchronization and communication"
category: "Verification (SVA, CRV & Coverage)"
tags: [clause, verification, core, ieee-1800-2023]
complexity: "moderate"
clause: "15"
pages: "372-382"
importance: "Core"
---

# Clause 15: Interprocess synchronization and communication

> **Part:** Part One: Design and Verification Constructs · **Pages:** 372–382 (11 pages) · **Priority:** Core

## Study Summary

Defines interprocess synchronization using `std::semaphore`, `std::mailbox`, named `event`s (`->`, `->>`), and `wait_order`.

## LRM Opening Snapshot

15. Interprocess synchronization and communication This clause describes the following: High-level and easy-to-use synchronization and communication mechanisms are essential to control the kinds of interactions that occur between dynamic processes used to model a complex system or a highly reactive testbench. The basic synchronization mechanism is the named event type, along with the event trigger and event control constructs (i.e., -> and @). This type of control is limited to static objects. It is adequate for synchronization at the hardware level and simple system level, but falls short of the needs of a highly dynamic, reactive testbench.

## Related Study Nodes

[[clause-09]] · [[clause-14]] · [[annex-g]] · [[ipc-and-dpi]]

## Subsections & Page Map (5 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `15.1` | General | p. 372 |
| `15.2` | Overview | p. 372 |
| `15.3` | Semaphores | p. 372 |
| `15.4` | Mailboxes | p. 374 |
| `15.5` | Named events | p. 377 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
