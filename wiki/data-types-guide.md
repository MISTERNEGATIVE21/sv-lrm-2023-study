---
title: "SystemVerilog Data Types & Aggregate Structures"
category: "Data Types, Aggregates & OOP"
tags: [types, arrays, queues, structs, map, essential]
complexity: "complex"
importance: "Essential"
---

# SystemVerilog Data Types & Aggregate Structures

Covers [[clause-06]] and [[clause-07]] — the bedrock of synthesizable RTL modeling and dynamic verification data structures.

## 2-State vs 4-State Types

| Type | States | Width | Signed? | Typical Use |
| --- | --- | --- | --- | --- |
| `logic` | 4-state (`0,1,x,z`) | 1-bit (vectorizable) | Unsigned default | Synthesizable RTL (replaces `reg`) |
| `bit` | 2-state (`0,1`) | 1-bit | Unsigned | Fast TB flags & vectors |
| `byte` / `shortint` / `int` / `longint` | 2-state | 8/16/32/64 | Signed | Loops, counters, TLM packets |
| `integer` / `time` | 4-state | 32 / 64 | Signed / Unsigned | Legacy / simulation time |

> **Gotcha:** Passing an `x` into a 2-state `bit` or `int` silently coerces `x`/`z` to `0` — dangerous when checking reset propagation!

## Packed vs Unpacked Arrays & Dynamic Containers

- **Packed array** (`logic [3:0][7:0] bus`): contiguous bit vector, synthesizable, supports arithmetic and slicing.
- **Unpacked array** (`logic [7:0] mem [0:255]`): element storage, models RAMs/register files.
- **Dynamic array** (`int d[]`): allocated at runtime via `new[N]`; ideal for variable-size packet payloads.
- **Queue** (`int q[$]`): O(1) `push_front`, `push_back`, `pop_front`, `pop_back`; ideal for scoreboards & FIFOs.
- **Associative array** (`int aa[string]`): sparse hash-like storage; ideal for modeling huge address spaces in TB memory models.

## 2023 Highlight: Functional `map()`

In IEEE 1800-2023 ([[whats-new-2023]], Clause 7.12.5):
```systemverilog
int scaled[] = A.map(x) with (x * 2 + x.index);
```

## Cross-Links

[[clause-06]] · [[clause-07]] · [[clause-11]] · [[whats-new-2023]] · [[rtl-best-practices]]
