---
title: "SystemVerilog Assertions (SVA) & Checkers"
category: "Verification (SVA, CRV & Coverage)"
tags: [sva, assertions, sequences, properties, formal, essential]
complexity: "complex"
importance: "Essential"
---

# SystemVerilog Assertions (SVA) & Checkers

Synthesizes [[clause-16]], [[clause-17]], and [[annex-f]].

## Immediate vs Deferred vs Concurrent Assertions

- **Immediate (`assert (expr)`)**: Procedural, evaluated instantaneously in the Active region like an `if`.
- **Deferred Immediate (`assert #0` / `assert final`)**: Eliminates combinational glitch false failures by deferring reporting to Observed/Postponed.
- **Concurrent (`assert property (...)`)**: Clock-sampled in the **Preponed** region ([[scheduling-regions]]) and evaluated in **Observed** across multiple cycles.

## High-Value SVA Operators

```systemverilog
// Overlapping (|->): rhs starts same cycle lhs finishes
property p_req_gnt;
  @(posedge clk) disable iff (!rst_n)
  req |-> ##[1:3] gnt;
endproperty

// Non-overlapping (|=>): rhs starts next cycle
// Repetition: a[*3] consecutive, a[->2] goto, a[=2] non-consecutive
// Stability: $rose(sig), $fell(sig), $stable(sig), $past(sig, 1)
assert property (p_req_gnt) else $error("Missing gnt after req");
```

## Binding Checkers Without Touching RTL

Use `bind` ([[clause-23]]) to attach assertion modules or `checker` blocks ([[clause-17]]) to any RTL instance cleanly for both simulation and formal verification.

## Cross-Links

[[clause-16]] · [[clause-17]] · [[clause-04]] · [[clause-23]] · [[annex-f]] · [[scheduling-regions]]
