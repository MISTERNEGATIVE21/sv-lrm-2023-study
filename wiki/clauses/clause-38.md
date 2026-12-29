---
title: "Clause 38 — VPI routine definitions"
category: "Foreign APIs (DPI-C & VPI)"
tags: [clause, apis-pli, reference, ieee-1800-2023]
complexity: "complex"
clause: "38"
pages: "1088-1146"
importance: "Reference"
---

# Clause 38: VPI routine definitions

> **Part:** Part Three: Application Programming Interfaces · **Pages:** 1088–1146 (59 pages) · **Priority:** Reference

## Study Summary

Reference definitions for all standard `vpi_*` routines for inspecting and controlling simulation objects.

## LRM Opening Snapshot

38. VPI routine definitions This clause describes the VPI routines and explains their function, syntax, and usage. The routines are listed in alphabetical order. The following conventions are used in the definitions of the PLI routines described in this clause: — Synopsis: A brief description of the PLI routine functionality, intended to be used as a quick reference when searching for PLI routines to perform specific tasks. — Syntax: The exact name of the PLI routine and the order of the arguments passed to the routine. — Returns: The definition of the value returned when the PLI routine is called, along with a brief description of what the value represents.

## Related Study Nodes

[[clause-36]] · [[clause-37]] · [[annex-k]] · [[annex-m]]

## Subsections & Page Map (41 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `38.1` | General | p. 1088 |
| `38.2` | vpi_chk_error() | p. 1088 |
| `38.3` | vpi_compare_objects() | p. 1089 |
| `38.4` | vpi_control() | p. 1091 |
| `38.5` | vpi_flush() | p. 1092 |
| `38.6` | vpi_get() | p. 1092 |
| `38.7` | vpi_get64() | p. 1093 |
| `38.8` | vpi_get_cb_info() | p. 1093 |
| `38.9` | vpi_get_data() | p. 1094 |
| `38.10` | vpi_get_delays() | p. 1095 |
| `38.11` | vpi_get_str() | p. 1097 |
| `38.12` | vpi_get_systf_info() | p. 1098 |
| `38.13` | vpi_get_time() | p. 1099 |
| `38.14` | vpi_get_userdata() | p. 1100 |
| `38.15` | vpi_get_value() | p. 1100 |
| `38.16` | vpi_get_value_array() | p. 1106 |
| `38.17` | vpi_get_vlog_info() | p. 1110 |
| `38.18` | vpi_handle() | p. 1111 |
| `38.19` | vpi_handle_by_index() | p. 1112 |
| `38.20` | vpi_handle_by_multi_index() | p. 1112 |
| `38.21` | vpi_handle_by_name() | p. 1113 |
| `38.22` | vpi_handle_multi() | p. 1114 |
| `38.23` | vpi_iterate() | p. 1114 |
| `38.24` | vpi_mcd_close() | p. 1115 |
| `38.25` | vpi_mcd_flush() | p. 1116 |
| `38.26` | vpi_mcd_name() | p. 1116 |
| `38.27` | vpi_mcd_open() | p. 1117 |
| `38.28` | vpi_mcd_printf() | p. 1118 |
| `38.29` | vpi_mcd_vprintf() | p. 1119 |
| `38.30` | vpi_printf() | p. 1119 |
| `38.31` | vpi_put_data() | p. 1120 |
| `38.32` | vpi_put_delays() | p. 1122 |
| `38.33` | vpi_put_userdata() | p. 1125 |
| `38.34` | vpi_put_value() | p. 1125 |
| `38.35` | vpi_put_value_array() | p. 1128 |
| `38.36` | vpi_register_cb() | p. 1132 |
| `38.37` | vpi_register_systf() | p. 1140 |
| `38.38` | vpi_release_handle() | p. 1144 |
| `38.39` | vpi_remove_cb() | p. 1144 |
| `38.40` | vpi_scan() | p. 1145 |
| `38.41` | vpi_vprintf() | p. 1146 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
