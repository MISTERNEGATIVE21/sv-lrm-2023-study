---
title: "Stratified Event Queue & Scheduling Semantics"
category: "Foundations & Scheduling"
tags: [scheduling, race-conditions, nba, reactive, essential]
complexity: "complex"
importance: "Essential"
---

# Stratified Event Queue & Scheduling Semantics

Clause **4** ([[clause-04]]) is the single highest-ROI chapter in the entire LRM for eliminating RTL/testbench race conditions and acing VLSI interviews.

## The Time-Slot Execution Loop

Within a single simulation time slot, SystemVerilog separates **Design Regions** from **Testbench (Reactive) Regions** around the **Observed** assertion evaluation region:

1. **Preponed** — Samples stable pre-edge values used by concurrent assertions ([[assertions-sva]]) and clocking block inputs ([[interfaces-clocking]]).
2. **Active** — Evaluates blocking assignments (`=`), continuous `assign`, RHS of NBA (`<=`), `$display`, and RTL `always_comb`/`always_ff`/`always` blocks.
3. **Inactive** — `#0` explicit zero-delay events (discouraged in RTL; loops back to Active).
4. **NBA (Nonblocking Assign Update)** — Updates LHS of all scheduled `<=` assignments (loops back to Active if triggered).
5. **Observed** — Evaluates concurrent assertion properties ([[clause-16]]).
6. **Reactive** — Runs `program` block processes ([[clause-24]]), assertion action blocks, and clocking block outputs.
7. **Re-Inactive** — `#0` events from Reactive code.
8. **Re-NBA** — Nonblocking assignment updates from Reactive code (loops back to Reactive).
9. **Postponed** — Read-only region for `$strobe`, `$monitor`, and final sampling. No value changes allowed!

## Golden Rules to Avoid Races

- Use **nonblocking (`<=`)** in sequential `always_ff` blocks so RHS reads happen in Active and LHS writes commit cleanly in NBA.
- Use **blocking (`=`)** in combinational `always_comb` / `always_latch` blocks.
- Never mix `=` and `<=` on the same variable.
- Prefer **clocking blocks** ([[clause-14]]) over legacy `program` blocks in modern UVM testbenches for deterministic sampling/driving skews.

## Cross-Links

[[clause-04]] · [[clause-09]] · [[clause-10]] · [[clause-14]] · [[clause-16]] · [[clause-24]] · [[interfaces-clocking]] · [[rtl-best-practices]]
