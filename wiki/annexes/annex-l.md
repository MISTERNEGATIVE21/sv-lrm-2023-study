---
title: "Annex L — vpi_compatibility.h"
category: "Normative & Informative Annexes"
tags: [annex, annexes, reference, ieee-1800-2023]
complexity: "simple"
clause: "Annex L"
pages: "1323-1325"
importance: "Reference"
---

# Annex L: vpi_compatibility.h

> **Part:** Annexes · **Pages:** 1323–1325 (3 pages) · **Priority:** Reference

## Study Summary

Full `vpi_compatibility.h` compatibility header.

## LRM Opening Snapshot

This include file contains special macro definitions required to support VPI compatibility mode functionality (see 36.12, especially 36.12.2.1). It is automatically included by vpi_user.h (see Annex K), and therefore should not be included directly from user application code. /******************************************************************************* * NOTE: THIS FILE IS INCLUDED BY vpi_user.h. DO NOT INCLUDE THIS FILE FROM * USER APPLICATION CODE. * This file contains the macro definitions used by the SystemVerilog PLI * to implement backwards compatibility mode functionality. ******************************************************************************/ #ifdef VPI_COMPATIBILITY_H #error "The vpi_compatibility.

## Related Study Nodes

[[clause-36]]

## Subsections & Page Map (2 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `L.1` | General | p. 1323 |
| `L.2` | Source code | p. 1323 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
