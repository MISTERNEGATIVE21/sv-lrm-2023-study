---
title: "Functional Coverage Modeling"
category: "Verification (SVA, CRV & Coverage)"
tags: [coverage, covergroup, coverpoint, cross, bins, essential]
complexity: "complex"
importance: "Essential"
---

# Functional Coverage Modeling

Synthesizes [[clause-19]] — closing the loop on verification completeness.

## Anatomy of a `covergroup`

```systemverilog
covergroup cg_pkt @(posedge clk);
  option.per_instance = 1;
  cp_len : coverpoint len {
    bins small       = {[1:16]};
    bins medium_[]   = {[17:64]};
    bins jumbo       = {[65:255]};
    illegal_bins bad = {0};
  }
  cp_cmd : coverpoint cmd iff (valid);
  cx_cmd_len : cross cp_cmd, cp_len {
    ignore_bins ign = binsof(cp_cmd.NOP);
  }
endgroup
```

## Key Gotchas

- `auto_bin_max` defaults to **64** — wide signals silently bucket ranges unless you declare explicit bins!
- Inside a class (Clause 19.4), an embedded covergroup must be constructed (`cg = new();`) inside the class constructor `new()`.
- Distinguish `option` (per-instance) from `type_option` (aggregate across all instances).

## Cross-Links

[[clause-19]] · [[clause-18]] · [[clause-40]] · [[constrained-random]] · [[oop-and-classes]]
