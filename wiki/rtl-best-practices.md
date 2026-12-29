---
title: "Synthesizable RTL Design Guidelines"
category: "Procedural RTL & Expressions"
tags: [rtl, always_comb, always_ff, packages, generate, essential]
complexity: "moderate"
importance: "Essential"
---

# Synthesizable RTL Design Guidelines

Synthesizes [[clause-09]], [[clause-10]], [[clause-12]], [[clause-23]], [[clause-26]], and [[clause-27]] for clean ASIC/FPGA design.

## Core Rules

1. **Use intent-specific procedural blocks:**
   - `always_ff @(posedge clk or negedge rst_n)` for flip-flops (`<=` only).
   - `always_comb` for combinational logic (`=` only; automatically infers sensitivity and runs at time 0!).
   - `always_latch` when intentionally inferring transparent latches.
2. **Replace `defparam` (deprecated in [[annex-c]])** with explicit named parameter overrides `#(.WIDTH(32))`.
3. **Use `typedef enum logic [...]`** for FSM states so waveforms and linters show human-readable names.
4. **Use `package` + `import pkg::*;`** cleanly, and avoid wildcard imports into compilation-unit scope (`$unit`).
5. **Prefer `.*` or explicit `.port(sig)`** connections to prevent silent positional width mismatches.
6. **Be cautious with `unique case` / `priority case`**: mismatches trigger runtime assertions AND synthesis assumptions about don't-care logic!

## Cross-Links

[[clause-03]] · [[clause-09]] · [[clause-10]] · [[clause-12]] · [[clause-23]] · [[clause-26]] · [[clause-27]] · [[annex-c]]
