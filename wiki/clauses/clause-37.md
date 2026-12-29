---
title: "Clause 37 — VPI object model diagrams"
category: "Foreign APIs (DPI-C & VPI)"
tags: [clause, apis-pli, reference, ieee-1800-2023]
complexity: "complex"
clause: "37"
pages: "998-1087"
importance: "Reference"
---

# Clause 37: VPI object model diagrams

> **Part:** Part Three: Application Programming Interfaces · **Pages:** 998–1087 (90 pages) · **Priority:** Reference

## Study Summary

VPI object model diagrams including 2023 updates for nettype declarations, generic interconnect, and concurrent assertions.

## LRM Opening Snapshot

37. VPI object model diagrams This clause describes the following: — Using VPI data models — VPI data model diagrams A handle is an opaque reference to an object in the VPI information model. It is represented as a value of the data type vpiHandle (see Annex K); however, the interpretation of the representation is implementation defined. A handle allows a VPI program to refer to an object without assuming details of the representation of the object. The VPI provides functions that operate on objects referred to by handles. The particular operations that are legal for an object referred to by a handle depend on the type of the object.

## Related Study Nodes

[[clause-36]] · [[clause-38]] · [[annex-m]] · [[whats-new-2023]]

## Subsections & Page Map (85 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `37.1` | General | p. 998 |
| `37.2` | VPI handles | p. 998 |
| `37.3` | VPI object classifications | p. 999 |
| `37.4` | Key to data model diagrams | p. 1005 |
| `37.5` | Module | p. 1008 |
| `37.6` | Interface | p. 1009 |
| `37.7` | Modport | p. 1009 |
| `37.8` | Interface task or function declaration | p. 1009 |
| `37.9` | Program | p. 1010 |
| `37.10` | Instance | p. 1011 |
| `37.11` | Instance arrays | p. 1013 |
| `37.12` | Scope | p. 1014 |
| `37.13` | IO declaration | p. 1015 |
| `37.14` | Ports | p. 1016 |
| `37.15` | Reference objects | p. 1017 |
| `37.16` | Nets | p. 1019 |
| `37.17` | Variables | p. 1025 |
| `37.18` | Packed array variables | p. 1029 |
| `37.19` | Variable select | p. 1030 |
| `37.20` | Memory | p. 1031 |
| `37.21` | Variable drivers and loads | p. 1031 |
| `37.22` | Object range | p. 1032 |
| `37.23` | Nettype declaration | p. 1032 |
| `37.24` | Generic interconnect | p. 1033 |
| `37.25` | Typespec | p. 1034 |
| `37.26` | Structures and unions | p. 1036 |
| `37.27` | Named events | p. 1037 |
| `37.28` | Parameter, spec param, def param, param assign | p. 1038 |
| `37.29` | Virtual interface | p. 1039 |
| `37.30` | Interface typespec | p. 1041 |
| `37.31` | Class definition | p. 1042 |
| `37.32` | Class typespec | p. 1043 |
| `37.33` | Class variables and class objects | p. 1045 |
| `37.34` | Constraint, constraint ordering, distribution | p. 1047 |
| `37.35` | Primitive, prim term | p. 1048 |
| `37.36` | UDP | p. 1049 |
| `37.37` | Intermodule path | p. 1049 |
| `37.38` | Constraint expression | p. 1050 |
| `37.39` | Module path, path term | p. 1051 |
| `37.40` | Timing check | p. 1052 |
| `37.41` | Task and function declaration | p. 1053 |
| `37.42` | Task and function call | p. 1054 |
| `37.43` | Frames | p. 1056 |
| `37.44` | Threads | p. 1057 |
| `37.45` | Delay terminals | p. 1057 |
| `37.46` | Net drivers and loads | p. 1058 |
| `37.47` | Continuous assignment | p. 1059 |
| `37.48` | Clocking block | p. 1060 |
| `37.49` | Assertion | p. 1061 |
| `37.50` | Concurrent assertion | p. 1062 |
| `37.51` | Property declaration | p. 1063 |
| `37.52` | Property specification | p. 1064 |
| `37.53` | Sequence declaration | p. 1065 |
| `37.54` | Sequence expression | p. 1066 |
| `37.55` | Immediate assertions | p. 1067 |
| `37.56` | Multiclock sequence expression | p. 1068 |
| `37.57` | Let | p. 1068 |
| `37.58` | Simple expressions | p. 1069 |
| `37.59` | Expressions | p. 1070 |
| `37.60` | Atomic statement | p. 1073 |
| `37.61` | Dynamic prefixing | p. 1074 |
| `37.62` | Event statement | p. 1075 |
| `37.63` | Process | p. 1075 |
| `37.64` | Assignment | p. 1076 |
| `37.65` | Event control | p. 1076 |
| `37.66` | While, repeat | p. 1077 |
| `37.67` | Waits | p. 1077 |
| `37.68` | Delay control | p. 1077 |
| `37.69` | Repeat control | p. 1078 |
| `37.70` | Forever | p. 1078 |
| `37.71` | If, if–else | p. 1078 |
| `37.72` | Case, pattern | p. 1079 |
| `37.73` | Expect | p. 1080 |
| `37.74` | For | p. 1080 |
| `37.75` | Do-while, foreach | p. 1080 |
| `37.76` | Alias statement | p. 1081 |
| `37.77` | Disables | p. 1081 |
| `37.78` | Return statement | p. 1081 |
| `37.79` | Assign statement, deassign, force, release | p. 1082 |
| `37.80` | Callback | p. 1082 |
| `37.81` | Time queue | p. 1083 |
| `37.82` | Active time format | p. 1083 |
| `37.83` | Attribute | p. 1084 |
| `37.84` | Iterator | p. 1085 |
| `37.85` | Generates | p. 1086 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
