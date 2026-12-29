---
title: "Interprocess Sync, Fork/Join & DPI-C"
category: "Foreign APIs (DPI-C & VPI)"
tags: [ipc, semaphore, mailbox, fork-join, dpi-c, core]
complexity: "moderate"
importance: "Core"
---

# Interprocess Sync, Fork/Join & DPI-C

Synthesizes [[clause-09]], [[clause-15]], [[clause-35]], and [[annex-h]].

## Process Fork Flavors

- `fork ... join` — waits for **all** spawned threads.
- `fork ... join_any` — resumes as soon as the **first** thread completes (common timeout pattern with `disable fork`).
- `fork ... join_none` — spawns background threads immediately without blocking.

> **Classic Trap:** Inside a `for` loop spawning `fork ... join_none`, capture loop variables with `automatic int idx = i;` so every thread doesn't see the final loop value!

## Synchronization Primitives (`std` package, [[annex-g]])

- **`semaphore`**: counting mutex (`get(n)`, `put(n)`, `try_get(n)`).
- **`mailbox #(T)`**: typed FIFO channel between producer/consumer threads (`put`, `get`, `peek`, `try_*`).
- **`event`**: trigger via `->e` (blocking) or `->>e` (nonblocking in NBA); prefer `wait(e.triggered)` over `@e` to avoid same-delta missed-event races.

## DPI-C Fast Foreign Interface ([[clause-35]])

```systemverilog
import "DPI-C" pure function int crc32_calc(input int data);
export "DPI-C" task sv_drive_word;
```

DPI-C lets C/C++ golden reference models plug directly into SystemVerilog with near-zero call overhead — far simpler than legacy VPI ([[clause-36]]).

## Cross-Links

[[clause-09]] · [[clause-13]] · [[clause-15]] · [[clause-35]] · [[annex-g]] · [[annex-h]]
