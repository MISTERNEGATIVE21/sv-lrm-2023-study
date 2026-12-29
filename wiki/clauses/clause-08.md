---
title: "Clause 8 — Classes"
category: "Data Types, Aggregates & OOP"
tags: [clause, types-and-oop, essential, ieee-1800-2023]
complexity: "complex"
clause: "8"
pages: "179-219"
importance: "Essential"
---

# Clause 8: Classes

> **Part:** Part One: Design and Verification Constructs · **Pages:** 179–219 (41 pages) · **Priority:** Essential

## Study Summary

Full OOP specification: classes, inheritance, polymorphism, interface classes, `:final`/`:initial`/`:extends` (2023), and `std::weak_reference` (Clause 8.30).

## LRM Opening Snapshot

This clause describes the following: — Virtual classes and methods — Parameterized classes A class is a type that includes data and subroutines (functions and tasks) that operate on those data. A class’s data are referred to as class properties, and its subroutines are called methods; both are members of the class. The class properties and methods, taken together, define the contents and capabilities of some kind of object. For example, a packet might be an object. It might have a command field, an address, a sequence number, a time stamp, and a packet payload. In addition, there are various things that can be done with a packet: initialize the packet, set the command, read the packet’s status, or check the sequence number.

## Related Study Nodes

[[clause-07]] · [[clause-13]] · [[clause-18]] · [[oop-and-classes]] · [[whats-new-2023]] · [[annex-g]]

## Subsections & Page Map (30 subsections)

| Section | Title | Printed Page |
| --- | --- | --- |
| `8.1` | General | p. 179 |
| `8.2` | Overview | p. 179 |
| `8.3` | Syntax | p. 180 |
| `8.4` | Objects (class instance) | p. 181 |
| `8.5` | Object properties and object parameter data | p. 183 |
| `8.6` | Object methods | p. 183 |
| `8.7` | Constructors | p. 184 |
| `8.8` | Typed constructor calls | p. 185 |
| `8.9` | Static class properties | p. 186 |
| `8.10` | Static methods | p. 186 |
| `8.11` | This | p. 187 |
| `8.12` | Assignment, renaming, and copying | p. 187 |
| `8.13` | Inheritance and subclasses | p. 189 |
| `8.14` | Overridden members | p. 190 |
| `8.15` | Super | p. 191 |
| `8.16` | Casting | p. 191 |
| `8.17` | Chaining constructors | p. 192 |
| `8.18` | Data hiding and encapsulation | p. 194 |
| `8.19` | Constant class properties | p. 195 |
| `8.20` | Virtual methods | p. 195 |
| `8.21` | Abstract classes and pure virtual methods | p. 198 |
| `8.22` | Polymorphism: dynamic method lookup | p. 199 |
| `8.23` | Class scope resolution operator :: | p. 200 |
| `8.24` | Out-of-block declarations | p. 202 |
| `8.25` | Parameterized classes | p. 203 |
| `8.26` | Interface classes | p. 206 |
| `8.27` | Typedef class | p. 215 |
| `8.28` | Classes and structures | p. 216 |
| `8.29` | Memory management | p. 216 |
| `8.30` | Weak references | p. 217 |

## Active Recall Checklist

- [ ] Skim the subsection map and locate key BNF rules in [[annex-a]].
- [ ] Review exact page references in `raw/1800-2023.pdf` (PDF page = printed page + 1).
- [ ] Connect this section to its related deep-dive guides above.
