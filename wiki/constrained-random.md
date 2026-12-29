---
title: "Constrained Random Verification (CRV)"
category: "Verification (SVA, CRV & Coverage)"
tags: [crv, constraints, randomize, soft, dist, essential]
complexity: "complex"
importance: "Essential"
---

# Constrained Random Verification (CRV)

Synthesizes [[clause-18]] — the engine behind coverage-driven verification.

## Core Mechanics

- `rand` — uniformly random subject to active constraints.
- `randc` — random-cyclic permutation (hits every legal value once before repeating; **cannot** use `solve...before`!).
- **Lifecycle:** `pre_randomize()` → Constraint Solver → `post_randomize()`.

## Essential Constraint Idioms

```systemverilog
class axi_txn;
  rand bit [3:0] len;
  rand bit [2:0] size;
  rand bit [31:0] addr;

  constraint c_burst {
    soft len inside {[0:15]};
    size dist {0 := 10, 1 := 20, [2:3] :/ 70};
    addr % (1 << size) == 0;
    solve size before addr; // shapes distribution, NOT solution space
  }
endclass
```

## Inline Controls & 2023 Checker Mode

- `txn.randomize() with { local::len == len; };` — use `local::` to disambiguate outer scope variables!
- `txn.randomize(null);` (highlighted in Clause 18.11 of 1800-2023) checks whether current state satisfies all constraints without generating new random values.
- `std::randomize(a, b) with { a < b; };` randomizes non-class variables cleanly.

## Cross-Links

[[clause-18]] · [[clause-08]] · [[clause-19]] · [[functional-coverage]] · [[oop-and-classes]] · [[whats-new-2023]]
