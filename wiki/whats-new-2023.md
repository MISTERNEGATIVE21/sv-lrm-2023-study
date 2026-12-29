---
title: "What's New in IEEE Std 1800-2023 vs 1800-2017"
category: "2023 Revision Highlights"
tags: [ieee-1800-2023, delta, revision, essential]
complexity: "moderate"
importance: "Essential"
---

# What's New in IEEE Std 1800-2023 vs 1800-2017

Verified directly against your downloaded `1800-2017.pdf` and `1800-2023.pdf` LRMs. **Good news for tool compatibility:** Annex B reserves the exact same **248 keywords** — no new reserved keywords were introduced in 2023!

## Headline Language Additions

### 1. Triple-Quoted Multiline String Literals (`"""..."""`) — [[clause-05]]
Syntax 5-3 adds `triple_quoted_string`, letting you embed newlines and unescaped single double-quotes directly inside string literals (great for UVM banners, SVUnit messages, and DPI/code templates).

```systemverilog
string banner = """
  IEEE 1800-2023
  "Zero" backslash escapes needed for quotes or newlines!
""";
```

### 2. Class & Method Inheritance Specifiers (`:final`, `:initial`, `:extends`) — [[clause-08]]
Compile-time intent specifiers prevent accidental subclassing and catch silent method-signature mismatch bugs (e.g., typoed overrides!).

```systemverilog
class :final TopPacket extends LinkedPacket;
  // Cannot be extended further (just like std::process in Annex G.6)
endclass

class Base;
  virtual function :initial void f1(); endfunction
endclass

class Derived extends Base;
  virtual function :extends :final void f1(); endfunction
endclass
```

### 3. Weak References (`std::weak_reference`) — [[clause-08]], [[annex-g]]
New Clause **8.30** & Annex **G.7** add `class weak_reference #(type class T)` inside the built-in `std` package so caches, observers, and scoreboards can point to objects without preventing automatic garbage collection.

```systemverilog
import std::*;
weak_reference#(my_txn) wr = new(txn_handle);
my_txn live = wr.get(); // returns null if object was collected
```

### 4. Typed Parameter Restrictions — [[clause-06]]
Clause 6 now lets you constrain `parameter type` declarations to specific basic data categories, catching misuse at elaboration time:

```systemverilog
module fifo #(
  parameter type struct T_DATA = my_pkg::pkt_t,
  parameter type enum   T_MODE = my_pkg::mode_e
) ( ... );
```

Supported forms: `type enum`, `type struct`, `type union`, `type class`, and `type interface class`.

### 5. Array `map()` Transformation Method — [[clause-07]]
New array manipulation method (Clause 7.12.5) with functional `with (...)` syntax and `item.index` access:

```systemverilog
int A[] = '{1, 2, 3};
int B[] = '{3, 4, 6};
int C[] = A.map(a) with (a + B[a.index]); // '{4, 6, 9}
```

### 6. Inline Random Variable Control & Verification Refinements — [[clause-18]], [[clause-19]], [[clause-37]]
- Explicit `randomize(null)` checker-mode semantics (Clause 18.11) and tightened inline `with` constraint rules (Clause 18.7).
- Clarified covergroup usage inside classes (Clause 19.4), timescale system tasks (Clause 20.4), severity tasks (Clause 20.10), and VPI models for nettypes, generic interconnects, and concurrent assertions (Clause 37.23, 37.24, 37.50).

## Cross-Links

[[oop-and-classes]] · [[data-types-guide]] · [[constrained-random]] · [[clause-05]] · [[clause-06]] · [[clause-07]] · [[clause-08]] · [[annex-b]] · [[annex-c]] · [[annex-g]]
