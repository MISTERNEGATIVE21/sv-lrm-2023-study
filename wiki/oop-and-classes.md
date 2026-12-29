---
title: "Object-Oriented Programming & 2023 Class Features"
category: "Data Types, Aggregates & OOP"
tags: [oop, classes, polymorphism, weak_reference, final, essential]
complexity: "complex"
importance: "Essential"
---

# Object-Oriented Programming & 2023 Class Features

Synthesizes [[clause-08]] — essential for UVM, VIP architecture, and modern SystemVerilog verification.

## Core OOP Pillars in SystemVerilog

- **Encapsulation:** default `public`, plus `local` (class only) and `protected` (class + subclasses).
- **Inheritance & Polymorphism:** `virtual function`/`task` enables dynamic dispatch through a base-class handle; `pure virtual` defines abstract contracts; `interface class` + `implements` gives multiple inheritance of APIs.
- **Memory Management:** Automatic garbage collection based on reachability: *strongly reachable*, *weakly reachable* (new in 2023!), and *unreachable*.
- **Parameterized Classes:** `class driver #(parameter type class T = base_txn);` — note that each specialization has its **own separate static members**.

## Shallow vs Deep Copy

- `dst = src;` copies the **handle** (both point to the same object).
- `dst = new src;` performs a **shallow copy** (copies properties, but nested object handles still alias!).
- Write a virtual `copy()` / `clone()` method for a true **deep copy**.

## New in 1800-2023

- **`:final`** seals classes or methods against extension/override.
- **`:initial`** asserts a method introduces a new virtual slot (not accidentally overriding).
- **`:extends`** asserts a method actually overrides a base-class method.
- **`std::weak_reference#(T)`** (Clause 8.30, [[annex-g]]) avoids memory leaks in caches/observers.

## Cross-Links

[[clause-08]] · [[clause-18]] · [[clause-19]] · [[annex-g]] · [[whats-new-2023]] · [[constrained-random]]
