---
title: "Interfaces, Modports & Clocking Blocks"
category: "Hierarchy, Interfaces & Packages"
tags: [interfaces, modport, clocking, virtual-interface, essential]
complexity: "complex"
importance: "Essential"
---

# Interfaces, Modports & Clocking Blocks

Synthesizes [[clause-14]], [[clause-24]], and [[clause-25]] — connecting DUT RTL cleanly to OOP testbenches.

## Interface + Modport + Clocking Block Pattern

```systemverilog
interface bus_if (input logic clk);
  logic       req, gnt;
  logic [7:0] data;

  clocking cb @(posedge clk);
    default input #1step output #0;
    output req, data;
    input  gnt;
  endclocking

  modport DUT (input clk, req, data, output gnt);
  modport TB  (clocking cb);
endinterface
```

- `input #1step` samples in the **Preponed** region — guaranteed race-free against RTL `always_ff` updates!
- Testbench classes cannot instantiate interfaces directly; pass a `virtual bus_if` handle via `uvm_config_db` or constructors.

## Cross-Links

[[clause-14]] · [[clause-24]] · [[clause-25]] · [[clause-04]] · [[scheduling-regions]]
